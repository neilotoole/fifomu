// Use of this source code is governed by the MIT license that can be
// found in the LICENSE file.
//
// Portions of this file are adapted from golang.org/x/sync/semaphore
// and from the Go standard library's sync package:
//
// Copyright 2009, 2017 The Go Authors. All rights reserved.
// Use of those portions is governed by a BSD-style
// license that can be found in the LICENSE-go file.

// Package fifomu provides a Mutex that grants the lock in strict
// first-come, first-served order: each caller takes a ticket as it enters
// Lock, and tickets are served in sequence.
//
// This is in contrast to sync.Mutex, where a single greedy goroutine can
// repeatedly unlock and relock the mutex without handing off to the other
// goroutines waiting for it. sync.Mutex does switch to a FIFO "starvation
// mode" once a waiting goroutine has been starved for 1ms, but that is too
// late for some use cases.
//
// [Mutex] has the same methods as [sync.Mutex], implements [sync.Locker],
// and adds a context-aware [Mutex.LockContext] method. It differs from
// sync.Mutex in two ways, described on [Mutex.TryLock] and [Mutex.Unlock].
//
// # When to use
//
// Use fifomu when contending goroutines must acquire the lock in the order
// they asked for it. Typical cases: streaming fan-out where consumers must
// be served in turn, and rate-limited queues where sync.Mutex's
// greedy-relock would starve some callers.
//
// If your code doesn't care who acquires the lock next, prefer sync.Mutex,
// which is faster under contention. If it cares about the order of the
// work and not of the lock, a channel or a bounded work queue often
// expresses that more directly.
//
// # FIFO guarantee
//
// The first thing Lock and LockContext do is take a ticket from an atomic
// counter. The mutex is then granted strictly in ticket order: no
// goroutine with a later ticket acquires it first, however the scheduler
// treats either of them.
//
// If a goroutine is preempted in the few instructions between calling
// Lock and taking its ticket, a goroutine that calls Lock later can take a
// ticket first, and so acquire the mutex first. In other words, it is
// ticket order that is strictly FIFO, not call order.
//
// # Performance
//
// An uncontended Lock costs about the same as sync.Mutex and never
// allocates. A caller that has to wait uses a channel and a list entry
// drawn from a sync.Pool, so waiting does not normally allocate either:
// only when the pool is empty, as it is at first and may be again after
// a garbage collection.
//
// Under contention fifomu is slower than sync.Mutex, and most of that
// cost is inherent to strict ordering. When the lock is released it
// goes to the next ticket holder, even if that goroutine isn't running
// yet; until it runs, the lock sits idle and everyone behind it waits.
// sync.Mutex would let a running goroutine take it instead.
//
// # How it works
//
// A Mutex is two atomic counters, next (the next ticket to issue) and
// serving (the ticket that owns the mutex), plus a sync.Mutex guarding a
// ticket-sorted list of waiters. Lock takes a ticket; if it is already
// being served, the caller owns the mutex without touching the inner
// lock. Otherwise the caller queues under its ticket and blocks.
//
// Unlock increments serving and, if a later ticket has been issued, wakes
// that ticket's waiter. If that caller hasn't queued yet, it finds its
// ticket being served when it gets there, so Unlock never waits for it.
//
// LockContext also waits on ctx.Done(). A canceled waiter leaves a
// tombstone under its ticket, to be skipped when its turn comes.
package fifomu

import (
	"context"
	"sync"
	"sync/atomic"
)

var _ sync.Locker = (*Mutex)(nil)

// A Mutex is a mutual exclusion lock that grants the lock in strict
// first-come, first-served order: each caller takes a ticket as it
// enters Lock, and tickets are served in sequence. See the package
// documentation for the precise guarantee.
// The zero value for a Mutex is an unlocked mutex.
//
// A Mutex must not be copied after first use.
//
// Mutex has the same methods as [sync.Mutex], and adds
// [Mutex.LockContext] for context-aware locking. It differs from
// sync.Mutex in two ways, described on [Mutex.TryLock] and
// [Mutex.Unlock].
//
// In the terminology of [the Go memory model], a Mutex gives the same
// guarantee as sync.Mutex. Number the acquisitions of m (each return
// of [Mutex.Lock], and each successful [Mutex.LockContext] or
// [Mutex.TryLock]) in the order in which m is granted, which is ticket
// order and not necessarily the order of the calls. Then the n'th call
// to [Mutex.Unlock] “synchronizes before” the m'th acquisition for any
// n < m. A failed call to LockContext or TryLock does not establish
// any “synchronizes before” relation at all.
//
// [the Go memory model]: https://go.dev/ref/mem
type Mutex struct {
	_ noCopy

	// waiters holds the callers blocked waiting for their ticket to be
	// served, plus tombstones for abandoned tickets, sorted by ticket.
	waiters list

	// mu guards waiters. It is only taken on slow paths: by a caller
	// whose ticket is not yet being served, by a LockContext caller
	// giving up, and by an unlocker that saw a later ticket issued.
	mu sync.Mutex

	// next is the next ticket to issue. Lock and LockContext take a
	// ticket with a single atomic increment; that increment is the
	// caller's place in line.
	//
	// next only decreases when LockContext gives up and its ticket,
	// plus any abandoned tickets directly before it, are the most
	// recently issued: those tickets are then un-issued and will be
	// handed out again. See Mutex.abandon.
	next atomic.Uint64

	// serving is the ticket that owns the mutex. The mutex is unlocked
	// when serving == next, that is, when the ticket being served has
	// not been issued yet. serving never decreases, and never exceeds
	// next.
	serving atomic.Uint64
}

// Invariants
//
// Lock, TryLock and Unlock read and write next and serving without
// holding m.mu, so the mutex is only correct because the following
// hold at every instant (for statements about m.waiters: whenever
// m.mu is not held). There are six places that write the two
// counters: the increment in Lock and LockContext, the CAS in TryLock,
// the CAS in Unlock, the CAS in handoff, the CAS in abandon, and the
// CAS in repair. A change to any of them must be checked against
// every invariant.
//
// The invariants describe correct use. A stray Unlock (one with no
// matching Lock) breaks 1, 2 and 5 for a while; handoff and repair
// are written to restore them, on a best-effort basis. The intent is
// that no other caller is left blocked, and that the Mutex is
// unlocked, consistent and usable again once every caller that
// acquired it has unlocked it. This is tested (see the TestMisuse_
// tests and the model checker's misuse mode), but it is deliberately
// left out of the public documentation: it is a defense, not part of
// the API contract.
//
//  1. serving <= next. The tickets in [serving, next) are the
//     outstanding ones. Each is either held by exactly one caller, or
//     abandoned and covered by exactly one tombstone; never both. The
//     caller holding ticket serving owns the mutex.
//
//  2. Every element of m.waiters covers tickets >= serving. A live
//     element is only inserted after served has reported false under
//     m.mu, and serving only passes a ticket when its owner unlocks
//     (by which time handoff has removed its element) or when handoff
//     skips its tombstone (removing it). Together with the list being
//     sorted, this is why handoff only ever looks at the front.
//
//  3. While a tombstone covering [lo, hi] is in the list, some ticket
//     above hi is outstanding (next >= hi+2). Otherwise abandon would
//     have rolled next back and removed it. So an abandoned ticket is
//     never the newest, and a ticket number is only reissued after the
//     tombstone covering it is gone.
//
//  4. Whenever serving equals a ticket that is in the list, a call to
//     handoff under m.mu is still to come. The Unlock that advanced
//     serving onto ticket t skips handoff only if it then reads
//     next == t, which by 1 and 3 means t was not outstanding, and so
//     not in the list. And abandon, which can turn the ticket being
//     served into a tombstone, calls handoff itself. This is what
//     rules out a lost wakeup.
//
//  5. serving never decreases. next decreases only in abandon, under
//     m.mu, and never below serving (by 2, the tombstone it rolls back
//     to starts at or above serving). In correct use repair never
//     writes.

// noCopy may be embedded into structs which must not be copied
// after the first use. It is a zero-sized marker type with Lock
// and Unlock methods so that `go vet -copylocks` detects accidental
// copies. See https://golang.org/issues/8005#issuecomment-190753527.
type noCopy struct{}

func (*noCopy) Lock()   {}
func (*noCopy) Unlock() {}

// Lock locks m.
// If the lock is already in use, the calling goroutine
// blocks until the mutex is available.
//
// Callers acquire m strictly in the order in which they take
// their tickets, which is the first thing Lock does. See the
// package documentation, under FIFO guarantee.
func (m *Mutex) Lock() {
	t := m.next.Add(1) - 1
	if m.serving.Load() == t {
		return
	}
	m.lockSlow(t)
}

func (m *Mutex) lockSlow(t uint64) {
	m.mu.Lock()
	if m.served(t) {
		m.mu.Unlock()
		return
	}

	w := waiterPool.Get().(waiter) //nolint:errcheck
	m.waiters.insert(t, w)
	m.mu.Unlock()

	w.wait()
	waiterPool.Put(w)
}

// LockContext locks m, blocking until the mutex is available or ctx
// is done. It returns nil if the caller now holds the mutex. If it
// gave up because ctx is done, it returns [context.Cause](ctx), and the
// caller does not hold the mutex.
//
// LockContext takes its place in line as [Mutex.Lock] does. If it gives up,
// its ticket is skipped, so the callers behind it are not held up.
//
// A nil return means only that the caller holds the mutex: LockContext
// can return nil although ctx is done, in two cases. It does not check
// ctx when the lock is available with no callers waiting for it. And
// giving up is not instantaneous: if the mutex is handed to the caller
// after ctx ends but before it has given up its ticket, it keeps the
// mutex, however long ago ctx ended. Callers that need strict behavior
// should check ctx.Err() after acquiring.
//
// LockContext panics if ctx is nil, whether or not the lock is
// available.
func (m *Mutex) LockContext(ctx context.Context) error {
	if ctx == nil {
		// Fail before taking a ticket. A ticket whose holder panics
		// on ctx.Done() later would never be released, and every
		// later caller would wait behind it forever.
		panic("fifomu: LockContext called with nil Context")
	}
	t := m.next.Add(1) - 1
	if m.serving.Load() == t {
		return nil
	}
	return m.lockContextSlow(ctx, t)
}

func (m *Mutex) lockContextSlow(ctx context.Context, t uint64) error {
	m.mu.Lock()
	if m.served(t) {
		m.mu.Unlock()
		return nil
	}

	w := waiterPool.Get().(waiter) //nolint:errcheck
	elem := m.waiters.insert(t, w)
	m.mu.Unlock()

	done := ctx.Done()
	if done == nil {
		// ctx can never be canceled (context.Background and the
		// like), so wait as Lock does. A select whose ctx case can
		// never fire would block just the same, but costs more.
		w.wait()
		waiterPool.Put(w)
		return nil
	}

	select {
	case <-done:
		err := context.Cause(ctx)
		m.mu.Lock()
		if w.tryReceive() {
			// Acquired the lock after we were canceled. Rather than
			// trying to fix up the queue, just pretend we didn't notice
			// the cancellation.
			err = nil
		} else {
			m.abandon(elem)
		}
		m.mu.Unlock()
		// Put w back outside the critical section — sync.Pool is
		// concurrency-safe, and both branches above leave w with an
		// empty buffer, so holding m.mu here would serialize pool
		// ops against other Lock/Unlock callers for no benefit.
		waiterPool.Put(w)
		return err

	case <-w:
		waiterPool.Put(w)
		return nil
	}
}

// served reports whether ticket t owns the mutex. Must be called with
// m.mu held by the holder of t, before t is added to m.waiters.
//
// In correct use serving never passes a ticket whose holder has not
// been told, so this is an equality test. The >= is deliberate: if a
// stray Unlock (one with no matching Lock) releases the mutex while
// t's holder is still on its way here, serving moves past t. Treating
// that as "t was served" lets the Lock call return, as it would for a
// sync.Mutex unlocked by another goroutine, instead of queuing a
// waiter that could never be signaled and would block every later
// ticket behind it.
func (m *Mutex) served(t uint64) bool {
	return !before(m.serving.Load(), t)
}

// abandon gives up the ticket of the waiter element e, on behalf of a
// LockContext caller whose ctx is done. Must be called with m.mu held,
// and e must not have been signaled.
//
// A ticket cannot simply be forgotten: the unlocker that eventually
// advances serving onto it must be able to tell an abandoned ticket
// from one whose holder has not reached the waiter list yet. So e
// becomes a tombstone, which Mutex.handoff skips.
//
// If that tombstone covers the most recently issued tickets, they are
// un-issued instead: next is rolled back and the tombstone discarded.
// A lone caller that retries LockContext with a timeout against a
// long-held mutex therefore leaves nothing behind. Tombstones that
// cannot be rolled back are merged into ranges by list.abandon, so the
// waiter list stays proportional to the number of callers that hold a
// ticket and have not given up: each tombstone that survives has such
// a caller's ticket directly above it, whether or not that caller has
// reached the list yet.
func (m *Mutex) abandon(e *element) {
	e = m.waiters.abandon(e)
	// The CAS fails if a later ticket has been issued. If it succeeds,
	// every ticket from e.lo up is abandoned and nobody holds one, so
	// taking them out of circulation cannot strand anyone. (The CAS
	// alone decides. The back-of-list test just skips it when a later
	// element shows it would fail.)
	if e == m.waiters.back() && m.next.CompareAndSwap(e.hi+1, e.lo) {
		m.waiters.remove(e)
	}
	// If the tombstone is still there and serving is already on it,
	// skip it now rather than leave that to the unlocker on its way
	// here. This is also what keeps a stray Unlock from doing lasting
	// damage: it may have moved serving onto or past e's tickets and
	// gone, in which case nobody else is coming.
	m.handoff()
}

// TryLock tries to lock m and reports whether it succeeded.
//
// Unlike [sync.Mutex.TryLock], TryLock never jumps the queue.
// sync.Mutex.TryLock takes the lock whenever the mutex happens to be
// free at that instant, even if other goroutines are waiting for it.
// TryLock reports false if any goroutine holds m or holds a ticket
// for it; taking the lock would violate FIFO ordering.
//
// A goroutine that has entered [Mutex.Lock] but not yet taken its
// ticket has no place in line, and does not stop TryLock from
// succeeding; see the package documentation, under FIFO guarantee.
//
// Note that while correct uses of TryLock do exist, they are rare,
// and use of TryLock is often a sign of a deeper problem
// in a particular use of mutexes.
func (m *Mutex) TryLock() bool {
	// If next still equals the serving value just read, no ticket is
	// outstanding, and the CAS issues us the one being served. serving
	// cannot have moved in between: it never exceeds next.
	s := m.serving.Load()
	return m.next.CompareAndSwap(s, s+1)
}

// Unlock unlocks m.
// It is a run-time error if m is not locked on entry to Unlock.
//
// A locked Mutex is not associated with a particular goroutine.
// It is allowed for one goroutine to lock a Mutex and then
// arrange for another goroutine to unlock it.
//
// Unlocking an unlocked Mutex is a panic, not a fatal error. A
// package outside the standard library cannot raise the
// unrecoverable fatal error that [sync.Mutex.Unlock] does, so Unlock
// panics with the same message instead. The panic can be recovered,
// and it leaves the Mutex unlocked and usable, but treat it as
// sync.Mutex does: as a bug.
//
// An Unlock with no matching Lock does not always panic. If another
// caller holds m, or is being handed it, the stray Unlock releases
// that caller's hold instead, as it would with a sync.Mutex. The
// panic may then fall to a caller that unlocks later, or to nobody.
func (m *Mutex) Unlock() {
	// The panic below reports misuse by the caller, and is documented
	// as recoverable. The panics on internal invariants (in particular
	// the waiter-pool-invariant panic in waiter.signal) are bug
	// detectors: they are not intended to be recoverable, and should
	// never fire in correct use of the package.
	var s uint64
	for {
		s = m.serving.Load()
		if !before(s, m.next.Load()) {
			panic("sync: unlock of unlocked mutex")
		}
		// The CAS only fails if another goroutine unlocked m at the
		// same time, which is misuse. Go round again: if nobody else
		// is waiting for m, the loser then finds it unlocked and
		// panics. (If later tickets are outstanding, a stray Unlock
		// is indistinguishable from unlocking on their behalf.)
		//
		// The test above is an ordering rather than s == next for the
		// same reason: misuse can briefly leave serving ahead of next
		// (see repair), and a further Unlock must not advance it.
		if m.serving.CompareAndSwap(s, s+1) {
			break
		}
	}

	// The mutex now belongs to ticket s+1. If that ticket has not been
	// issued, m is unlocked and there is nobody to tell: whoever is
	// issued s+1 will find it already being served.
	if m.next.Load() == s+1 {
		return
	}
	m.unlockSlow()
}

func (m *Mutex) unlockSlow() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.handoff()
}

// handoff makes sure that the holder of the ticket being served finds
// out that it owns the mutex. Must be called with m.mu held.
//
// The ticket being served is in one of four states:
//
//   - Not issued. The mutex is unlocked; nothing to do.
//   - Issued, but its holder has not reached the waiter list yet. The
//     holder will see that its ticket is being served, either on its
//     fast path or in served under m.mu; nothing to do.
//   - Queued as a waiter. Signal it.
//   - Abandoned. Advance serving past the tombstone and look again.
//
// The first two cases are the same from here: the front of the waiter
// list is ahead of the ticket being served. The list is sorted, so
// only the front needs inspecting.
//
// handoff is idempotent, which matters because unlockers do not hold
// m.mu when they advance serving: by the time one gets here, the
// ticket it handed to may have locked and unlocked again.
//
// In correct use the front of the list is never behind serving. A
// stray Unlock (one with no matching Lock) can make it so, by
// advancing serving a second time before the first unlocker gets
// here. handoff therefore treats every element at or behind serving
// as due: a waiter is signaled, as served would have let it through
// had it not queued yet, and a tombstone is dropped. Leaving such an
// element in place would block every later ticket behind it.
func (m *Mutex) handoff() {
	m.repair()
	for {
		e := m.waiters.front()
		if e == nil {
			return
		}
		s := m.serving.Load()
		if before(s, e.lo) {
			return
		}

		if e.abandoned() {
			if !before(e.hi, s) {
				// serving is on the tombstone: move it past. Nobody
				// owns an abandoned ticket, so in correct use no
				// Unlock is advancing serving concurrently and the
				// CAS succeeds. Either way, look again.
				m.serving.CompareAndSwap(s, e.hi+1)
				continue
			}
			m.waiters.remove(e)
			continue
		}

		due := e.lo == s
		w := e.value
		m.waiters.remove(e)
		w.signal()
		if due {
			return
		}
		// e was behind serving (see above). Go on to whoever serving
		// is on now. This is belt and braces: every Unlock that
		// advances serving onto an issued ticket calls handoff, so
		// there are as many calls as there are waiters to wake, and
		// the model checker cannot tell the difference if each call
		// stops here. Going on does not depend on that count.
	}
}

// repair restores serving <= next. Must be called with m.mu held.
//
// In correct use this never does anything. A stray Unlock can
// advance serving just as abandon rolls next back onto the same
// ticket, leaving serving ahead of next. The tickets in between were
// released without ever being reissued, so they are written off:
// next is moved up to serving, and the mutex is unlocked and
// consistent again. Every Unlock that can cause this goes on to call
// handoff, which is why the repair lives here.
func (m *Mutex) repair() {
	for {
		// serving first: it only goes up, and next is never behind it
		// in correct use, so reading them in this order cannot make a
		// consistent pair look inconsistent.
		s := m.serving.Load()
		n := m.next.Load()
		if !before(n, s) {
			return
		}
		m.next.CompareAndSwap(n, s)
	}
}

// before reports whether ticket a was issued before ticket b. The
// comparison is on the signed difference, so that ordering survives
// the ticket counter wrapping around. It is only meaningful for
// tickets less than 2^63 apart, which any two tickets in use at the
// same time are: that many calls to Lock would take centuries.
func before(a, b uint64) bool {
	return int64(a-b) < 0 //nolint:gosec // wraparound-safe ordering
}

var waiterPool = sync.Pool{New: func() any { return waiter(make(chan struct{}, 1)) }}

// waiter is a single-slot handoff channel used to notify a queued
// goroutine that it has acquired the mutex. waiterPool produces and
// recycles these; every code path that returns a waiter to the pool
// guarantees its buffer is empty.
type waiter chan struct{}

// signal delivers a lock-acquired handoff to w. Must be called with
// Mutex.mu held, and w's buffer must be empty at call time — both
// invariants are maintained by the mutex protocol and every
// waiterPool return path.
//
// signal uses a non-blocking send (select-with-default) so that any
// future change which violates the pool invariant fails loudly with
// a panic, rather than reintroducing a historical deadlock.
//
// The history: an earlier version of this package used an unbuffered
// channel for the handoff. A LockContext caller whose ctx fired
// concurrently with the send would commit to the ctx.Done branch of
// its outer select, leaving this sender parked on w while still
// holding Mutex.mu — deadlocking the canceling receiver (which needs
// Mutex.mu to inspect w) and every subsequent Lock caller piling up
// behind Mutex.mu.
func (w waiter) signal() {
	select {
	case w <- struct{}{}:
	default:
		panic("fifomu: waiter pool invariant violated (channel buffer not empty)")
	}
}

// wait blocks until signal is called on w. Used by Lock, and by
// LockContext when ctx can never be canceled, neither of which has a
// cancellation channel to watch. Otherwise LockContext needs to
// select on ctx.Done too, so it writes `case <-w:` inline instead.
func (w waiter) wait() {
	<-w
}

// tryReceive non-blockingly receives any pending signal on w,
// returning true if one was consumed. Used by LockContext's cancel
// handler to distinguish "ctx fired before signal" (false, abandon
// the ticket and return the ctx error) from "signal raced with
// ctx cancel" (true, accept the lock and return nil).
func (w waiter) tryReceive() bool {
	select {
	case <-w:
		return true
	default:
		return false
	}
}
