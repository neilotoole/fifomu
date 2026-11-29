# overtake

A measurement tool, not part of the `fifomu` package. It measures how often
a goroutine waiting for a lock is overtaken by one that asked for the lock
later, on two versions of `fifomu.Mutex` and on two controls: `sync.Mutex`
and a one-permit [`semaphore.Weighted`](https://pkg.go.dev/golang.org/x/sync/semaphore).

It is a separate Go module, so it stays out of `fifomu`'s build, tests,
coverage and dependencies.

## What it measures

A waiter publishes an atomic marker immediately before it calls `Lock`.
Greedy workers unlock and relock in a loop. An **overtake** is a worker
acquisition whose `Lock` call began after the marker was visible to it, and
which succeeded before the waiter acquired. A worker that already held the
lock, or had already asked for it, when the marker was published is not
counted. `main.go` describes how that is attributed exactly.

The marker is published *before* `Lock` is called. The interval measured is
therefore the one a caller perceives, and it includes the few instructions
before the lock's own first instruction. No lock can protect that interval,
so a strictly FIFO lock still shows a small number of overtakes here.

## Running it

```shell
./run.sh                 # HEAD against v0.2.0
./run.sh HEAD master     # any two git refs
DUR=10s ./run.sh         # longer runs (default 3s each, 63 runs in all)
```

The refs are checked out into temporary git worktrees, which are removed on
exit. Results go to `results/` as JSON lines, and a table is printed. Run it
on an otherwise idle machine.

The matrix covers:

- **Natural runs**, where nothing is forced: 1, 2, 4 and 10 for `GOMAXPROCS`,
  with one and four greedy workers; a low-contention case, where workers
  pause between unlocking and relocking; and a CPU-pressure case, with more
  spinning goroutines than processors.
- **A forced demonstration**, where the waiter yields between its marker and
  `Lock`. This shows what a forced schedule does. It is not a natural
  frequency, and it overtakes almost every trial on every implementation.
- **A ticket classification** of the new version (`instr/`). It runs against
  a temporary copy of the source with a `LockT` method added, which returns
  the ticket a caller was issued, and reports whether each overtake happened
  before the waiter took its ticket or after. An overtake after is a
  violation of the FIFO guarantee.

## Reading the results

- **Use the share of trials with any overtake, and the percentiles.** The
  mean and the maximum are dominated by rare trials in which the waiter was
  descheduled between its marker and `Lock`, and they occur on every
  implementation.
- **A huge count is not a huge harm.** On one core, a waiter descheduled at
  that point waits one scheduler time slice, about 10 ms, as any preempted
  goroutine on one core does. The worker here relocks in a tight loop, so it
  fits up to millions of acquisitions into that time. The count reflects the
  worker's loop; the waiter's delay is the scheduler's, and from the lock's
  point of view the waiter had not asked yet.
- **Zero observed is not zero probability.**
- **The rates depend on the harness.** How many instructions sit between the
  marker and the lock changes how often the pre-ticket interval is hit. The
  comparison between implementations is meaningful; the absolute rates are
  not a property of the lock alone.
- **Runs vary.** Repeat a comparison several times before reading anything
  into a small difference.
