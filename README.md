# fifomu: mutex with FIFO lock acquisition

[![Go Reference](https://pkg.go.dev/badge/github.com/neilotoole/fifomu.svg)](https://pkg.go.dev/github.com/neilotoole/fifomu)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/neilotoole/fifomu/blob/master/LICENSE)
![Pipeline](https://github.com/neilotoole/fifomu/actions/workflows/go.yml/badge.svg)
[![codecov](https://codecov.io/gh/neilotoole/fifomu/branch/master/graph/badge.svg)](https://codecov.io/gh/neilotoole/fifomu)
[![Benchmarks](https://img.shields.io/badge/benchmarks-trend-blue)](https://neilotoole.github.io/fifomu/dev/bench/)

[`fifomu`](https://pkg.go.dev/github.com/neilotoole/fifomu) is a Go
package that provides a [`Mutex`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex)
that grants the lock in strict first-come, first-served order: each caller
takes a ticket as it enters [`Lock`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.Lock),
and tickets are served in sequence.

This is in contrast to [`sync.Mutex`](https://pkg.go.dev/sync#Mutex), where
a single greedy goroutine can repeatedly unlock and relock the mutex without
handing off to the other goroutines waiting for it. `sync.Mutex` does switch
to a FIFO "starvation mode" once a waiting goroutine has been starved for
1ms, but that is too late for some use cases. Hence this package.

`fifomu.Mutex` has the same methods as `sync.Mutex`, implements
[`sync.Locker`](https://pkg.go.dev/sync#Locker), and adds a context-aware
[`LockContext`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.LockContext)
method. It depends only on the standard library.


## When to use

Use `fifomu.Mutex` when contending goroutines must acquire the lock in the
order they asked for it. Concrete examples:

- **Streaming fan-out.** A single producer writes bytes to a shared buffer;
  many consumers read from it. Each consumer needs the next chunk in the
  order it arrived at the read point, not whichever one the scheduler
  happens to favor. [`streamcache`](https://github.com/neilotoole/streamcache)
  uses `fifomu` to serialize readers this way.
- **Rate-limited work queues where ordering matters.** If 20 goroutines
  block on the same lock and each performs a few milliseconds of work,
  `sync.Mutex` may hand the lock back to the same goroutine multiple times
  before some waiters ever run. `fifomu.Mutex` serves each of them in turn.
- **Test/debug scaffolding** where acquiring in call order simplifies
  reasoning about which goroutine sees what state.

### When not to use

- **You don't care who acquires the lock next.** This is the common case.
  Use `sync.Mutex`: it is simpler and, under contention, faster, and its
  starvation-mode fallback at 1ms is usually good enough. See
  [Performance](#performance).
- **You care about order, but not about the lock.** If the goal is to
  process work in the order it arrives, a channel or a bounded work queue
  often expresses that more directly. Treat a need for FIFO locking as a
  possible code smell.

Benchmark your own workload before committing to `fifomu.Mutex`.

## Usage

`fifomu` requires Go 1.26 or later.

```shell
go get github.com/neilotoole/fifomu
```

Use it as you would `sync.Mutex`. The zero value is an unlocked mutex.

```go
package main

import "github.com/neilotoole/fifomu"

func main() {
  mu := &fifomu.Mutex{}
  mu.Lock()
  defer mu.Unlock()

  // ... Do something critical
}
```

[`Mutex.LockContext`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.LockContext)
blocks until the mutex is available or `ctx` is done. If it gives up, it
returns [`context.Cause(ctx)`](https://pkg.go.dev/context#Cause); it can
also succeed although `ctx` is done, as described under
[`LockContext` and cancellation](#lockcontext-and-cancellation).

```go
func foo(ctx context.Context) error {
  mu := &fifomu.Mutex{}
  if err := mu.LockContext(ctx); err != nil {
    // Oh dear, ctx was cancelled
    return err
  }
  defer mu.Unlock()

  // ... Do something critical

  return nil
}
```

The full API is documented on
[pkg.go.dev](https://pkg.go.dev/github.com/neilotoole/fifomu).


## Semantics

### FIFO guarantee

The first thing `Lock` and `LockContext` do is take a ticket from an atomic
counter. The mutex is then granted strictly in ticket order: no goroutine
with a later ticket acquires it first, however the scheduler treats either
of them.

If a goroutine is preempted in the few instructions between calling `Lock`
and taking its ticket, a goroutine that calls `Lock` later can take a
ticket first, and so acquire the mutex first. In other words: *it is ticket
order that is strictly FIFO, not call order.*

### Differences from `sync.Mutex`

- **`TryLock` never jumps the queue.**
  [`sync.Mutex.TryLock`](https://pkg.go.dev/sync#Mutex.TryLock) takes the
  lock and returns `true` whenever the mutex happens to be free at that
  instant, even if other goroutines are waiting for it.
  [`fifomu.Mutex.TryLock`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.TryLock)
  returns `false` if any goroutine holds the mutex or is waiting for it;
  taking the lock would violate FIFO ordering.
- **Unlocking an unlocked mutex is a panic, not a fatal error.** A package
  outside the standard library cannot raise the unrecoverable fatal error
  that [`sync.Mutex.Unlock`](https://pkg.go.dev/sync#Mutex.Unlock) does, so
  [`fifomu.Mutex.Unlock`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.Unlock)
  panics with the same message instead. Treat it the same way: as a bug.

### `LockContext` and cancellation

`LockContext` waits its turn like `Lock`. If `ctx` ends while it waits, it
gives up its ticket and returns `context.Cause(ctx)` without the lock. The
ticket is then skipped, so the callers behind it are not held up.

- **It can return `nil` although `ctx` is done.** `LockContext` does not
  check `ctx` when the mutex is free. And giving up is not instantaneous:
  if the mutex is handed to the caller after `ctx` ends but before it has
  given up its ticket, it keeps the mutex, however long ago `ctx` ended. A
  `nil` return means only that the caller holds the mutex; if more than
  that matters, check `ctx.Err()` after acquiring.
- **It panics if `ctx` is nil,** whether or not the mutex is free.


## Performance

Measured on a 2021 MacBook Pro (M1 Max) with Go 1.27, using the benchmark
shapes of Go's `sync/mutex_test.go`. Each figure is the median of ten
runs, with its variation, as reported by
[`benchstat`](https://pkg.go.dev/golang.org/x/perf/cmd/benchstat).

- **Uncontended:** about the same as `sync.Mutex`, at 1 to 2 ns.
- **Contended:** roughly 1.5× to 3× slower than `sync.Mutex`.
- **`MutexSpin`:** about 10× slower. This workload rewards spinning, and
  a FIFO mutex can't spin.
- **`LockContext`:** the same as `Lock` with a context that can't be
  canceled, such as `context.Background()`. With one that can, roughly a
  third slower than `Lock` when contended, because a waiter also has to
  watch `ctx.Done()`.
- **Allocations:** none per operation in these benchmarks. An uncontended
  call never allocates, and a caller that has to wait reuses pooled
  objects.

Most of the contended cost is inherent to strict ordering. When the lock is
released it goes to the next ticket holder, even if that goroutine isn't
running yet; until it runs, the lock sits idle and everyone behind it
waits. `sync.Mutex` would let a running goroutine take it instead.

| Benchmark | `sync.Mutex` | `fifomu` | Ratio |
|---|---|---|---|
| `MutexUncontended` | 1.68 ns ± 7% | 1.19 ns ± 7% | 0.71× |
| `Mutex` | 124.6 ns ± 1% | 182.1 ns ± 1% | 1.46× |
| `MutexSlack` | 114.0 ns ± 1% | 187.7 ns ± 19% | 1.65× |
| `MutexWork` | 131.5 ns ± 1% | 210.2 ns ± 6% | 1.60× |
| `MutexWorkSlack` | 116.8 ns ± 2% | 215.0 ns ± 2% | 1.84× |
| `MutexNoSpin` | 144.7 ns ± 2% | 426.2 ns ± 22% | 2.95× |
| `MutexSpin` | 232.1 ns ± 12% | 2373 ns ± 2% | 10.2× |

To reproduce:

```shell
GOMAXPROCS=10 go test -bench . -benchmem -run='^$' -count=10 | benchstat -
```

CI runs the benchmarks on every push to `master` and charts them at
[neilotoole.github.io/fifomu/dev/bench](https://neilotoole.github.io/fifomu/dev/bench/).
Those numbers come from shared runners, so read them as a trend, not as
absolute performance. Pull requests are benchmarked base against head on a
single runner, with the difference reported by `benchstat`.


## How it works

`fifomu.Mutex` is a [ticket lock](https://en.wikipedia.org/wiki/Ticket_lock):
two atomic counters, `next` (the next ticket to issue) and `serving` (the
ticket that owns the mutex), plus a `sync.Mutex` guarding a ticket-sorted
list of waiters.

- **`Lock`** takes a ticket by incrementing `next`. If that ticket is
  already being served, the caller owns the mutex. Otherwise it queues
  under its ticket and blocks.
- **`Unlock`** increments `serving` and, if a later ticket has been issued,
  wakes that ticket's waiter. If that caller hasn't queued yet, it finds
  its ticket being served when it gets there, so `Unlock` never waits for
  it.
- **`LockContext`** also waits on `ctx.Done()`, if `ctx` can be canceled.
  A canceled caller leaves a tombstone under its ticket, which is skipped
  when its turn comes.
- **`TryLock`** succeeds only if the mutex is unlocked and no ticket is
  outstanding.

An uncontended `Lock` is two atomic operations and never allocates. A
caller that has to wait uses a channel and a list entry drawn from a
`sync.Pool`, so waiting does not normally allocate either. The source
comments in [`fifomu.go`](fifomu.go) cover the design in detail.


## Testing and correctness

`fifomu` is a concurrency primitive, so the suite goes beyond unit tests.
Everything runs under the race detector, and
[`goleak`](https://pkg.go.dev/go.uber.org/goleak) fails the run if any
goroutine is left behind.

- **Standard library tests.** An adapted port of Go's `sync/mutex_test.go`.
- **Ordering and cancellation tests.** Each rarely-taken path, such as a
  signal beating a cancellation or the ticket counter wrapping around, is
  forced deterministically.
- **Exhaustive scenarios.** Every sequence of `Lock`, `LockContext`,
  `TryLock`, `Unlock` and cancellation up to a fixed length, checked step
  by step against a trivially correct reference model.
- **Model checker.** `fifomu`'s locking algorithm restated as a state machine,
  with every interleaving of a few threads checked for mutual exclusion,
  FIFO order and freedom from deadlock. It checks the protocol, not the
  compiled code, and must catch bugs seeded on purpose.
- **Misuse tests.** An `Unlock` with no matching `Lock` must not leave any
  caller blocked or the mutex unusable.
- **Stress tests.** Goroutines performing random operations, asserting at
  most one holder at a time.

The scenario test and the model checker run at small bounds by default and
at larger ones in CI. To go deeper locally:

```shell
FIFOMU_SCENARIO_LEN=8 go test -run '^TestScenarios_' .
FIFOMU_MODEL=2x4,3x2,4x1 FIFOMU_MODEL_MISUSE=2x4,3x2,4x1 go test -run '^TestModel_' .
```

An on-demand [soak workflow](.github/workflows/soak.yml) re-runs the suite
for a set time across architectures and `GOMAXPROCS` values.


## Changelog

### Unreleased

- **`LockContext`** with a context that can never be canceled, such as
  `context.Background()`, now waits the way `Lock` does, and costs the same.
  It used to cost about 12% more than `Lock` when contended.

### v0.3.0 (2026-11-29)

`Mutex` is now a ticket lock: a caller's place in line is fixed by a single
atomic step at the top of `Lock`, and the lock is granted strictly in that
order. See [#12](https://github.com/neilotoole/fifomu/pull/12) for the
details.

Earlier versions didn't fully live up to the FIFO claim. Goroutines in the
waiter queue were served in order, but a caller's place was only fixed once
it joined the queue, and under contention a later caller could join ahead
of it. In measurements with greedy competitors this affected up to about 3%
of contended acquisitions, usually by a single place. That window is now a
few instructions wide; see [FIFO guarantee](#fifo-guarantee).

The API is unchanged, but three behaviors differ:

- **`TryLock`** returns `false` if an earlier caller is part-way through
  `Lock` or `LockContext`, even if the mutex is momentarily free. In v0.2.0
  it could succeed.
- **`Lock` and `LockContext`** wait behind such a caller, where in v0.2.0
  they could take the mutex ahead of it.
- **`LockContext(nil)`** always panics. In v0.2.0 it succeeded if the mutex
  was free.

Compared with v0.2.0, an uncontended `Lock` takes about half the time, but
contended locking is roughly 5% to 10% slower, depending on the workload.

### v0.2.0 (2026-05-23)

- Fixed a deadlock in `LockContext` when a context cancellation raced
  with `Unlock`.
- A `Mutex` is usable again after recovering from the "unlock of unlocked
  mutex" panic.
- Requires Go 1.26.

### v0.1.2 (2024-03-12)

- Lowered the required Go version from 1.21 to 1.20.

### v0.1.1 (2024-01-19)

- Internal simplification and more tests. No behavior change.

### v0.1.0 (2024-01-19)

- Initial release.


## Related

- [`streamcache`](https://github.com/neilotoole/streamcache) uses `fifomu` to ensure fairness
  for concurrent readers of a stream.
- [`sq`](https://github.com/neilotoole/sq) uses `fifomu` indirectly via `streamcache`.


## License

`fifomu` is released under the [MIT license](LICENSE).

Parts of it are adapted from the Go project: the tests in `fifomu_test.go`
from the standard library's `sync` package, and portions of `fifomu.go` and
`list.go` from `sync`, `container/list` and
[`golang.org/x/sync/semaphore`](https://pkg.go.dev/golang.org/x/sync/semaphore).
Those parts are copyright The Go Authors and are used under the BSD-style
license in [LICENSE-go](LICENSE-go).
