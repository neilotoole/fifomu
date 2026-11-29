package fifomu

import (
	"context"
	"fmt"
	"math/rand/v2"
	"runtime"
	"strconv"
	"sync"
	"testing"
	"time"
)

// describeStuck reports the state of a Mutex that a caller is stuck on.
// Whatever went wrong may have left m.mu held, so it must not block on
// it: the counters are atomic, and the list is only inspected if m.mu
// happens to be free.
func describeStuck(m *Mutex) string {
	list := "unknown (m.mu is held)"
	if m.mu.TryLock() {
		list = strconv.Itoa(m.waiters.len)
		m.mu.Unlock()
	}
	return fmt.Sprintf("next=%d serving=%d list elements=%s",
		m.next.Load(), m.serving.Load(), list)
}

// unlockRecovering calls m.Unlock and swallows the "unlock of unlocked
// mutex" panic. Once a stray Unlock is in play, which caller finds the
// mutex already unlocked is not specified, so every Unlock in this
// test has to be prepared for it. Any other panic is a bug in the
// mutex, and is let through.
func unlockRecovering(m *Mutex) {
	defer func() {
		if r := recover(); r != nil && r != "sync: unlock of unlocked mutex" {
			panic(r)
		}
	}()
	m.Unlock()
}

// TestMisuse_StressNoWaiterStranded throws stray Unlocks at a mutex
// that real goroutines are busy locking, queuing on, timing out of and
// unlocking. The targeted misuse tests cover the interleavings known
// to have gone wrong, and the model checker covers a model of the
// code; this lets the scheduler look for others in the code itself.
//
// Mutual exclusion and ordering are not checked: a stray Unlock
// releases a mutex someone else holds, and nothing can be promised to
// those callers. What is checked is that the damage is contained.
// Every call must return, so no round may hang, and when the round is
// over the mutex must be unlocked, consistent and still working.
func TestMisuse_StressNoWaiterStranded(t *testing.T) {
	rounds := 3000
	if testing.Short() {
		rounds = 300
	}

	for round := range rounds {
		seed := uint64(round) + 1
		var m Mutex
		var wg sync.WaitGroup

		const workers, strays = 4, 2
		for g := range workers {
			wg.Go(func() {
				rng := rand.New(rand.NewPCG(seed, uint64(g)))
				for range 1 + rng.IntN(4) {
					switch rng.IntN(4) {
					case 0, 1:
						m.Lock()
					case 2:
						ctx, cancel := context.WithTimeout(context.Background(),
							time.Duration(rng.IntN(200))*time.Microsecond)
						err := m.LockContext(ctx)
						cancel()
						if err != nil {
							continue
						}
					default:
						if !m.TryLock() {
							continue
						}
					}
					if rng.IntN(2) == 0 {
						runtime.Gosched() // hold the mutex across a reschedule
					}
					unlockRecovering(&m)
				}
			})
		}
		for g := range strays {
			wg.Go(func() {
				rng := rand.New(rand.NewPCG(seed, uint64(workers+g)))
				for range 1 + rng.IntN(3) {
					for range rng.IntN(4) {
						runtime.Gosched()
					}
					unlockRecovering(&m) // no matching Lock
				}
			})
		}

		done := make(chan struct{})
		go func() {
			wg.Wait()
			close(done)
		}()
		select {
		case <-done:
		case <-time.After(20 * time.Second):
			t.Fatalf("round %d: a caller was left blocked; %s", round, describeStuck(&m))
		}

		// At rest: unlocked, consistent, nothing left in the list.
		m.mu.Lock()
		next, serving, listLen := m.next.Load(), m.serving.Load(), m.waiters.len
		m.mu.Unlock()
		if next != serving || listLen != 0 {
			t.Fatalf("round %d: not unlocked at rest: next=%d serving=%d list elements=%d",
				round, next, serving, listLen)
		}

		// Still working: a correctly used Lock, a waiter queued behind
		// it, and their two Unlocks.
		m.Lock()
		acquired := make(chan struct{})
		go func() {
			m.Lock()
			close(acquired)
		}()
		waitFor(t, "Lock to queue", func() bool { return WaitersLen(&m) == 1 })
		m.Unlock()
		select {
		case <-acquired:
		case <-time.After(20 * time.Second):
			t.Fatalf("round %d: a waiter queued after the misuse was never served", round)
		}
		m.Unlock()
		requireUnlocked(t, &m)
	}
}
