//go:build fifomu_lockt

// Command instr is the secondary experiment: the same measurement as
// overtake, on an instrumented copy of fifomu whose LockT method returns
// the ticket it was issued. It classifies each overtake as pre-ticket
// (the worker's ticket is earlier than A's, so A had not yet taken its
// place in line) or post-ticket (the worker's ticket is later than A's,
// which the FIFO guarantee forbids).
//
// fifomu has no LockT method, so this does not build against the real
// package, hence the build tag. run.sh builds it against a temporary
// copy of the source with lockt.go.txt added.
//
// Returning the ticket changes the code slightly, so timings here are
// not comparable to the primary runs.
package main

import (
	"encoding/json"
	"flag"
	"math/rand/v2"
	"os"
	"runtime"
	"sync"
	"sync/atomic"
	"time"

	"github.com/neilotoole/fifomu"
)

//go:noinline
func spin(n int) (x uint64) {
	for i := 0; i < n; i++ {
		x += uint64(i) ^ x<<1
	}
	return x
}

func main() {
	workers := flag.Int("workers", 1, "greedy workers")
	dur := flag.Duration("dur", 3*time.Second, "run time")
	mode := flag.String("mode", "natural", "natural | forced-yield")
	pressure := flag.Int("pressure", 0, "extra spinning goroutines")
	agap := flag.Int("agap", 2000, "max waiter spin between trials")
	flag.Parse()
	forced := *mode == "forced-yield"

	var (
		mu     fifomu.Mutex
		intent atomic.Uint64
		over   atomic.Uint32
		maxT   atomic.Uint64 // ticket+1 of the latest-ticketed overtake this trial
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
				mu.Lock()
				close(first)
			} else {
				<-first
				mu.Lock()
			}
			for {
				mu.Unlock()
				if stop.Load() {
					return
				}
				m := intent.Load()
				t := mu.LockT()
				if m != 0 && intent.Load() == m {
					over.Add(1)
					if t+1 > maxT.Load() {
						maxT.Store(t + 1)
					}
				}
			}
		}()
	}
	<-first

	rng := rand.New(rand.NewPCG(1, 2))
	var trials, anyPre, anyPost, preSum int
	var preMax uint32
	deadline := time.Now().Add(*dur)
	for id := uint64(1); time.Now().Before(deadline); id++ {
		sink.Add(spin(rng.IntN(*agap + 1)))
		intent.Store(id)
		if forced {
			runtime.Gosched()
		}
		tA := mu.LockT()
		n := over.Swap(0)
		mx := maxT.Swap(0)
		intent.Store(0)
		mu.Unlock()
		trials++
		if n > 0 {
			if mx-1 > tA {
				anyPost++ // a worker with a later ticket acquired first
			} else {
				anyPre++
				preSum += int(n)
				preMax = max(preMax, n)
			}
		}
	}
	stop.Store(true)
	wg.Wait()
	_ = json.NewEncoder(os.Stdout).Encode(map[string]any{
		"procs": runtime.GOMAXPROCS(0), "workers": *workers, "mode": *mode, "pressure": *pressure,
		"trials": trials, "trials_with_pre_ticket_overtake": anyPre,
		"trials_with_post_ticket_overtake": anyPost,
		"pre_ticket_overtakes_total":       preSum, "pre_ticket_overtakes_max": preMax,
	})
}
