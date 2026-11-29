// Command overtake measures how often a waiter is overtaken on a lock.
//
// A waiter A publishes an atomic intent marker immediately before
// calling Lock. Greedy workers repeatedly release and reacquire the
// lock. An overtake is an acquisition by a worker whose Lock call
// began after A's marker was visible to it, and which succeeded before
// A acquired.
//
// Attribution is done on the worker side so that an acquisition
// already held, or already requested, when A published is excluded:
// a worker reads the marker just before it calls Lock, and counts the
// acquisition only if the marker was set then and is still the same
// trial's marker once it holds the lock. A clears the marker and
// collects the count while it holds the lock, so both are exact.
//
// The marker is published before the call to Lock, so the interval it
// measures includes anything that happens to A between the marker and
// the lock's own first instruction. It does not isolate the interval
// inside Lock.
//
// See README.md for how to run it, and run.sh for the full matrix.
package main

import (
	"bufio"
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"math/rand/v2"
	"os"
	"runtime"
	"slices"
	"sync"
	"sync/atomic"
	"time"

	"github.com/neilotoole/fifomu"
	"golang.org/x/sync/semaphore"
)

type locker interface {
	Lock()
	Unlock()
}

type semMu struct{ s *semaphore.Weighted }

func (m semMu) Lock()   { _ = m.s.Acquire(context.Background(), 1) }
func (m semMu) Unlock() { m.s.Release(1) }

func newLock(impl string) locker {
	switch impl {
	case "fifomu":
		return &fifomu.Mutex{}
	case "sync":
		return &sync.Mutex{}
	case "semaphore":
		return semMu{semaphore.NewWeighted(1)}
	}
	panic("unknown impl " + impl)
}

//go:noinline
func spin(n int) (x uint64) {
	for i := 0; i < n; i++ {
		x += uint64(i) ^ x<<1
	}
	return x
}

type result struct {
	Label      string  `json:"label"`
	Impl       string  `json:"impl"`
	Procs      int     `json:"procs"`
	Workers    int     `json:"workers"`
	Mode       string  `json:"mode"`
	Case       string  `json:"case"`
	Trials     int     `json:"trials"`
	AnyFrac    float64 `json:"frac_any_overtake"`
	OvP50      uint32  `json:"overtakes_p50"`
	OvP95      uint32  `json:"overtakes_p95"`
	OvP99      uint32  `json:"overtakes_p99"`
	OvMax      uint32  `json:"overtakes_max"`
	OvMean     float64 `json:"overtakes_mean"`
	NaiveMean  float64 `json:"naive_mean"`
	NaiveMax   uint32  `json:"naive_max"`
	WaitP50    int64   `json:"wait_ns_p50"`
	WaitP95    int64   `json:"wait_ns_p95"`
	WaitP99    int64   `json:"wait_ns_p99"`
	WaitMax    int64   `json:"wait_ns_max"`
	WorkerAcqs uint64  `json:"worker_acquisitions"`
}

func pct[T int64 | uint32](s []T, p float64) T {
	if len(s) == 0 {
		return 0
	}
	return s[min(len(s)-1, int(p*float64(len(s))))]
}

func main() {
	var (
		label    = flag.String("label", "", "label for the fifomu build under test")
		impl     = flag.String("impl", "fifomu", "fifomu | sync | semaphore")
		workers  = flag.Int("workers", 1, "greedy workers")
		dur      = flag.Duration("dur", 3*time.Second, "run time")
		mode     = flag.String("mode", "natural", "natural | forced-yield")
		hold     = flag.Int("hold", 0, "worker spin iterations while holding the lock")
		gap      = flag.Int("gap", 0, "worker spin iterations between Unlock and Lock")
		agap     = flag.Int("agap", 2000, "max waiter spin iterations between trials")
		pressure = flag.Int("pressure", 0, "extra goroutines spinning without the lock")
		cse      = flag.String("case", "greedy", "name of this case, for the report")
		maxTr    = flag.Int("max", 2_000_000, "stop after this many trials")
		summary  = flag.String("summarize", "", "print a table of the results in this JSON-lines file, and exit")
	)
	flag.Parse()
	if *summary != "" {
		summarize(*summary)
		return
	}
	forced := *mode == "forced-yield"

	mu := newLock(*impl)
	var (
		intent atomic.Uint64 // 0, or the id of the trial A is waiting in
		over   atomic.Uint32 // overtakes in the current trial (strict attribution)
		acqs   atomic.Uint64 // every worker acquisition
		stop   atomic.Bool
		wg     sync.WaitGroup
		sink   atomic.Uint64
	)

	for i := 0; i < *pressure; i++ {
		go func() {
			for !stop.Load() {
				sink.Add(spin(5000))
			}
		}()
	}

	first := make(chan struct{})
	for w := 0; w < *workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if w == 0 {
				mu.Lock() // the run starts with a worker holding the lock
				close(first)
			} else {
				<-first
				mu.Lock()
			}
			for {
				acqs.Add(1)
				if *hold > 0 {
					sink.Add(spin(*hold))
				}
				mu.Unlock()
				if stop.Load() {
					return
				}
				if *gap > 0 {
					sink.Add(spin(*gap))
				}
				m := intent.Load() // was A's marker visible before this Lock call?
				mu.Lock()
				if m != 0 && intent.Load() == m {
					over.Add(1)
				}
			}
		}()
	}
	<-first

	rng := rand.New(rand.NewPCG(1, 2))
	ov := make([]uint32, 0, 1<<20)
	naive := make([]uint32, 0, 1<<20)
	wait := make([]int64, 0, 1<<20)
	deadline := time.Now().Add(*dur)
	for id := uint64(1); len(ov) < *maxTr && time.Now().Before(deadline); id++ {
		sink.Add(spin(rng.IntN(*agap + 1)))
		before := acqs.Load()
		t0 := time.Now()
		intent.Store(id) // the marker, immediately before the call
		if forced {
			runtime.Gosched()
		}
		mu.Lock()
		w := time.Since(t0)
		n := over.Swap(0)
		nv := acqs.Load() - before
		intent.Store(0)
		mu.Unlock()
		ov = append(ov, n)
		naive = append(naive, uint32(nv))
		wait = append(wait, int64(w))
	}
	stop.Store(true)
	wg.Wait()

	r := result{Label: *label, Impl: *impl, Procs: runtime.GOMAXPROCS(0), Workers: *workers,
		Mode: *mode, Case: *cse, Trials: len(ov), WorkerAcqs: acqs.Load()}
	var any int
	var sum, nsum float64
	for i, n := range ov {
		if n > 0 {
			any++
		}
		sum += float64(n)
		nsum += float64(naive[i])
		if naive[i] < n {
			fmt.Fprintf(os.Stderr, "attribution error: naive %d < strict %d\n", naive[i], n)
			os.Exit(2)
		}
	}
	if len(ov) > 0 {
		r.AnyFrac = float64(any) / float64(len(ov))
		r.OvMean = sum / float64(len(ov))
		r.NaiveMean = nsum / float64(len(ov))
	}
	slices.Sort(ov)
	slices.Sort(naive)
	slices.Sort(wait)
	r.OvP50, r.OvP95, r.OvP99 = pct(ov, .50), pct(ov, .95), pct(ov, .99)
	r.WaitP50, r.WaitP95, r.WaitP99 = pct(wait, .50), pct(wait, .95), pct(wait, .99)
	if len(ov) > 0 {
		r.OvMax, r.NaiveMax, r.WaitMax = ov[len(ov)-1], naive[len(naive)-1], wait[len(wait)-1]
	}
	_ = json.NewEncoder(os.Stdout).Encode(r)
}

// summarize prints the results in a JSON-lines file as a table.
func summarize(path string) {
	f, err := os.Open(path)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	defer f.Close()

	fmt.Printf("%-15s %-13s %3s %3s %-12s %9s %10s %5s %5s %6s %9s %9s %12s\n",
		"case", "mode", "P", "W", "impl", "trials", "any %", "p50", "p95", "p99", "max", "wait p50", "wait max")
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		var r result
		if err := json.Unmarshal(sc.Bytes(), &r); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		fmt.Printf("%-15s %-13s %3d %3d %-12s %9d %10.4f %5d %5d %6d %9d %9s %12s\n",
			r.Case, r.Mode, r.Procs, r.Workers, r.Label, r.Trials, 100*r.AnyFrac,
			r.OvP50, r.OvP95, r.OvP99, r.OvMax,
			time.Duration(r.WaitP50), time.Duration(r.WaitMax))
	}
}
