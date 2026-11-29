[![Go Reference](https://pkg.go.dev/badge/github.com/neilotoole/fifomu.svg)](https://pkg.go.dev/github.com/neilotoole/fifomu)
[![Go Report Card](https://goreportcard.com/badge/neilotoole/fifomu)](https://goreportcard.com/report/neilotoole/fifomu)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/neilotoole/fifomu/blob/master/LICENSE)
![Pipeline](https://github.com/neilotoole/fifomu/actions/workflows/go.yml/badge.svg)
[![codecov](https://codecov.io/gh/neilotoole/fifomu/branch/master/graph/badge.svg)](https://codecov.io/gh/neilotoole/fifomu)
[![Benchmarks](https://img.shields.io/badge/benchmarks-trend-blue)](https://neilotoole.github.io/fifomu/dev/bench/)

# fifomu: mutex with FIFO lock acquisition

[`fifomu`](https://pkg.go.dev/github.com/neilotoole/fifomu) is a Go
package that provides a [`Mutex`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex)
that grants the lock in strict first-come, first-served order: each caller
takes a ticket as it enters [`Lock`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.Lock),
and tickets are served in sequence.

This is in contrast to [`sync.Mutex`](https://pkg.go.dev/sync#Mutex), where
a single goroutine can repeatedly unlock and relock the mutex without
handing off to the goroutines waiting for it. `sync.Mutex` does switch to a
FIFO "starvation mode" once a waiter has been starved for 1ms, but that is
too late for some use cases.

> [!NOTE]
> Unless you need the FIFO behavior, you should prefer `sync.Mutex`.
> For typical workloads, its "greedy-relock" behavior requires less goroutine
> switching and yields better performance. See the [benchmarks](#benchmarks)
> section below.

`fifomu.Mutex` implements the exported methods of `sync.Mutex` and is
API-compatible with it (and by extension implements [`sync.Locker`](https://pkg.go.dev/sync#Locker)).
It also provides a bonus context-aware [`LockContext`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.LockContext)
method.

> **FIFO guarantee.** `Lock` and `LockContext` begin by taking a ticket
> from an atomic counter, and the mutex is granted strictly in ticket order.
> A caller's place in line is fixed by that single atomic increment, which
> never blocks: once a goroutine holds a ticket, no goroutine that takes a
> later ticket acquires the mutex first, however the scheduler treats either
> of them afterwards.
>
> A caller's place is decided by when it takes its ticket, not by when it
> calls `Lock`. If two goroutines call `Lock` at almost the same instant,
> the one that takes its ticket first goes first. A goroutine that is
> preempted between entering `Lock` and taking its ticket has not yet taken
> a place in line, so a goroutine that calls `Lock` later can take a ticket
> first and acquire the mutex ahead of it.

> **`TryLock` deviation from `sync.Mutex`.** `fifomu.Mutex.TryLock` succeeds
> only if the mutex is unlocked and no other caller holds a ticket for it.
> This is deliberate: a `TryLock` that took the lock ahead of a caller that
> already had its place in line would violate FIFO ordering.

> **`Unlock` deviation from `sync.Mutex`.** Unlocking an unlocked
> `fifomu.Mutex` is an ordinary panic, with the same message `sync.Mutex`
> reports. In `sync.Mutex` it is a fatal error that cannot be recovered.

> **Misuse is not supported.** These guarantees are for callers that pair
> every `Unlock` with a `Lock`. As with `sync.Mutex`, an `Unlock` with no
> matching `Lock` releases a mutex that someone else holds, so mutual
> exclusion and ordering are lost for the callers involved. `fifomu` is
> written to contain the damage, so that other callers are not left blocked
> and the mutex recovers once its holders have unlocked it. That is tested,
> but it is a best-effort defense, not part of the API contract.

## When to use

`fifomu.Mutex` is useful when the order in which contending goroutines
acquire the lock matters, and `sync.Mutex`'s willingness to let a running
goroutine re-take the lock ahead of sleeping waiters is a problem. Concrete
examples:

- **Streaming fan-out.** A single producer writes bytes to a shared buffer;
  many consumers read from it. Each consumer needs the next chunk in the
  order it arrived at the read point, not whichever one the scheduler
  happens to favor. [`streamcache`](https://github.com/neilotoole/streamcache)
  uses `fifomu` to serialize readers this way.
- **Rate-limited work queues where ordering matters.** If 20 goroutines
  block on the same lock and each performs a few milliseconds of work,
  `sync.Mutex` may hand the lock back to the same goroutine multiple times
  before some waiters ever run. `fifomu.Mutex` distributes more evenly.
- **Test/debug scaffolding** where acquiring in call order simplifies
  reasoning about which goroutine sees what state.

If your code doesn't care who acquires the lock next — which is the common
case — use `sync.Mutex`. It's simpler, faster, and the starvation-mode
fallback at 1ms is usually good enough.


## Usage

Add the package to your `go.mod` via `go get`:

```shell
go get github.com/neilotoole/fifomu
```

Then import it and use it as you would `sync.Mutex`:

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

Additionally, `fifomu` provides a context-aware
[`Mutex.LockContext`](https://pkg.go.dev/github.com/neilotoole/fifomu#Mutex.LockContext)
method that blocks until the mutex is available or `ctx` is done, returning
the value of [`context.Cause(ctx)`](https://pkg.go.dev/context#Cause).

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

Two caveats for `LockContext`:

- If `ctx` is already done when `LockContext` is called and the lock is
  available with no callers waiting, `LockContext` may still succeed without
  blocking.
- If the mutex becomes available concurrently with `ctx` cancellation,
  `LockContext` may acquire the mutex and return `nil` even though `ctx`
  is done.

In both cases, callers that require ctx-strict behavior should re-check
`ctx.Err()` after acquiring.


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
- **`LockContext`** also waits on `ctx.Done()`. A canceled caller leaves a
  tombstone under its ticket, which is skipped when its turn comes.
- **`TryLock`** succeeds only if the mutex is unlocked and no ticket is
  outstanding.

An uncontended `Lock` is two atomic operations, and `Lock` and `LockContext`
do not allocate in steady state. The source comments in
[`fifomu.go`](fifomu.go) cover the design in detail.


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
- **Model checker.** The locking protocol restated as a state machine,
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


## Benchmarks

Measured on a 2021 MacBook Pro (M1 Max) with Go 1.27, using the benchmark
shapes of Go's `sync/mutex_test.go`. Each figure is the median of ten
runs, with its variation, as reported by
[`benchstat`](https://pkg.go.dev/golang.org/x/perf/cmd/benchstat).

- **Uncontended:** about the same as `sync.Mutex`, at 1 to 2 ns.
- **Contended:** roughly 1.5× to 3× slower than `sync.Mutex`.
- **`MutexSpin`:** about 10× slower. This workload rewards spinning, and
  a FIFO mutex can't spin.
- **`LockContext`:** roughly 10% slower than `Lock` when contended.
- **Allocations:** none, for `Lock` or `LockContext`.

Benchmark your own workload before committing to `fifomu.Mutex`. Needing
FIFO lock acquisition is often a sign that a channel, a bounded work queue
or `sync.Cond` would fit better.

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


## Requirements

- **Go 1.26 or later.** The package is generic-free, but the tests and
  benchmarks use `for b.Loop()` (Go 1.24+) and `sync.WaitGroup.Go`
  (Go 1.25+).
- **Non-stdlib dependency (tests only):** [`golang.org/x/sync`](https://pkg.go.dev/golang.org/x/sync),
  used only by the benchmark baselines — `fifomu.Mutex` itself
  depends only on the standard library (`context`, `sync` and `sync/atomic`).
- **Test-only dependency:** [`go.uber.org/goleak`](https://pkg.go.dev/go.uber.org/goleak).


## Changelog

### v0.3.0 (unreleased)

`Mutex` is now a ticket lock, and grants the lock in strict ticket order.

Earlier versions didn't fully live up to the FIFO claim. Goroutines in the
waiter queue were served in order, but a caller's place was only fixed once
it joined the queue. In the brief window between calling `Lock` and getting
there, a later caller could get in ahead. This only happened under
contention heavy enough for callers to race to join the queue. This release
closes that window: a caller's place is fixed by a single atomic step at
the top of `Lock`.

The API is unchanged, but three behaviors differ:

- `TryLock` fails while another caller is in the middle of acquiring an
  unlocked mutex.
- An unlocked mutex is reserved for the next ticket holder, even if that
  goroutine isn't running yet.
- `LockContext(nil)` always panics. It used to succeed if the mutex was
  free.

Compared with v0.2.0, an uncontended `Lock` takes about half the time, and
contended operations are up to 10% slower.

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
