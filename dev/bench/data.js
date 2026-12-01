window.BENCHMARK_DATA = {
  "lastUpdate": 1796103967504,
  "repoUrl": "https://github.com/neilotoole/fifomu",
  "entries": {
    "fifomu benchmarks": [
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "distinct": true,
          "id": "b1965b42b43dbafe925a4ee21a09507e7ce86b03",
          "message": "ci: track benchmark performance and alert on regressions\n\nAdd a `bench` job that runs the benchmarks on the ubuntu leg and appends\nresults to the orphan `benchmark-data` branch via\nbenchmark-action/github-action-benchmark, building a performance trend\nover time (chart at dev/bench/ on that branch).\n\nRuns only on pushes to master, where the GITHUB_TOKEN is writable; the\njob grants itself contents: write while the rest of the workflow stays\nread-only. A regression past the 200% threshold posts a commit comment\n(cc @neilotoole) but does not fail the build, since shared CI runners are\ntoo noisy for a hard perf gate.",
          "timestamp": "2026-05-23T15:08:58-06:00",
          "tree_id": "25e5eb65459777f0f6ac558e5400f825d67d906a",
          "url": "https://github.com/neilotoole/fifomu/commit/b1965b42b43dbafe925a4ee21a09507e7ce86b03"
        },
        "date": 1779570591700,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 15.84,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "69789457 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 15.84,
            "unit": "ns/op",
            "extra": "69789457 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "69789457 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "69789457 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 318.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3421452 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 318.7,
            "unit": "ns/op",
            "extra": "3421452 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3421452 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3421452 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 143.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8382662 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 143.8,
            "unit": "ns/op",
            "extra": "8382662 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8382662 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8382662 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 6.011,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "199405125 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 6.011,
            "unit": "ns/op",
            "extra": "199405125 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "199405125 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "199405125 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 13.28,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "89738632 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 13.28,
            "unit": "ns/op",
            "extra": "89738632 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "89738632 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "89738632 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 14.77,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "83446263 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 14.77,
            "unit": "ns/op",
            "extra": "83446263 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "83446263 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "83446263 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 53.25,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "22764212 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 53.25,
            "unit": "ns/op",
            "extra": "22764212 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "22764212 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "22764212 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 245.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4945532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 245.2,
            "unit": "ns/op",
            "extra": "4945532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4945532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4945532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 452.2,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2711962 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 452.2,
            "unit": "ns/op",
            "extra": "2711962 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2711962 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2711962 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 116.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10297264 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 116.1,
            "unit": "ns/op",
            "extra": "10297264 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10297264 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10297264 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 248,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4936894 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 248,
            "unit": "ns/op",
            "extra": "4936894 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4936894 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4936894 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 439.3,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2750188 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 439.3,
            "unit": "ns/op",
            "extra": "2750188 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2750188 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2750188 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 68.86,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "17579598 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 68.86,
            "unit": "ns/op",
            "extra": "17579598 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "17579598 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "17579598 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 277.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4350532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 277.8,
            "unit": "ns/op",
            "extra": "4350532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4350532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4350532 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 476.3,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2524522 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 476.3,
            "unit": "ns/op",
            "extra": "2524522 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2524522 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2524522 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 129.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9685285 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 129.6,
            "unit": "ns/op",
            "extra": "9685285 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9685285 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9685285 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 274,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4385520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 274,
            "unit": "ns/op",
            "extra": "4385520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4385520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4385520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 457.9,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2624834 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 457.9,
            "unit": "ns/op",
            "extra": "2624834 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2624834 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2624834 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 391,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "3079870 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 391,
            "unit": "ns/op",
            "extra": "3079870 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "3079870 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3079870 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 971.6,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1228933 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 971.6,
            "unit": "ns/op",
            "extra": "1228933 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1228933 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1228933 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1085,
            "unit": "ns/op\t      56 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1085,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1199,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "994159 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1199,
            "unit": "ns/op",
            "extra": "994159 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "994159 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "994159 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2610,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "452409 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2610,
            "unit": "ns/op",
            "extra": "452409 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "452409 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "452409 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3108,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "377276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3108,
            "unit": "ns/op",
            "extra": "377276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "377276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "377276 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "distinct": true,
          "id": "2faa390f1303f9578297354a726e4722391a21f8",
          "message": "ci: add PR-time benchmark comparison against master baseline\n\nAdd a `bench-pr` job that benchmarks the PR head and compares it against\nthe latest entry on benchmark-data, rendering the diff in the run summary\nand commenting only on a >=200% regression. It never pushes the PR's own\nnumbers to history and never fails the build.\n\nGated to same-repo, non-Dependabot PRs: those are the only ones whose\npull_request GITHUB_TOKEN can read the repo and post comments. The job\ngrants itself pull-requests: write while keeping contents read-only.",
          "timestamp": "2026-05-23T15:13:44-06:00",
          "tree_id": "ad1e3f40079a7719e840ab010dbb1c7a12898a3e",
          "url": "https://github.com/neilotoole/fifomu/commit/2faa390f1303f9578297354a726e4722391a21f8"
        },
        "date": 1779570881789,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.843,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "209761231 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.843,
            "unit": "ns/op",
            "extra": "209761231 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "209761231 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "209761231 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 246.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4864498 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 246.4,
            "unit": "ns/op",
            "extra": "4864498 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4864498 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4864498 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 128.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9312798 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 128.1,
            "unit": "ns/op",
            "extra": "9312798 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9312798 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9312798 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.295,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "521727439 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.295,
            "unit": "ns/op",
            "extra": "521727439 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "521727439 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "521727439 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.477,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "218912520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.477,
            "unit": "ns/op",
            "extra": "218912520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "218912520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "218912520 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 7.423,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "161742602 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 7.423,
            "unit": "ns/op",
            "extra": "161742602 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "161742602 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "161742602 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 14.84,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "80286724 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 14.84,
            "unit": "ns/op",
            "extra": "80286724 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "80286724 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "80286724 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 204.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5880604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 204.9,
            "unit": "ns/op",
            "extra": "5880604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5880604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5880604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 353.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3405007 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 353.8,
            "unit": "ns/op",
            "extra": "3405007 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3405007 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3405007 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 58.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "20768413 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 58.3,
            "unit": "ns/op",
            "extra": "20768413 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "20768413 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "20768413 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 208.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5644599 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 208.1,
            "unit": "ns/op",
            "extra": "5644599 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5644599 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5644599 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 351.3,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3403111 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 351.3,
            "unit": "ns/op",
            "extra": "3403111 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3403111 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3403111 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 46.11,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "25867033 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 46.11,
            "unit": "ns/op",
            "extra": "25867033 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "25867033 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "25867033 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 245.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4870255 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 245.6,
            "unit": "ns/op",
            "extra": "4870255 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4870255 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4870255 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 404,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2986863 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 404,
            "unit": "ns/op",
            "extra": "2986863 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2986863 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2986863 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 51.26,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "23618206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 51.26,
            "unit": "ns/op",
            "extra": "23618206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "23618206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "23618206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 263,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4809061 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 263,
            "unit": "ns/op",
            "extra": "4809061 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4809061 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4809061 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 381,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2789654 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 381,
            "unit": "ns/op",
            "extra": "2789654 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2789654 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2789654 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 279.9,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4305398 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 279.9,
            "unit": "ns/op",
            "extra": "4305398 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4305398 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4305398 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 800.2,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1518543 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 800.2,
            "unit": "ns/op",
            "extra": "1518543 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1518543 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1518543 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 902.7,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1319175 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 902.7,
            "unit": "ns/op",
            "extra": "1319175 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1319175 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1319175 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 745.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1596726 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 745.7,
            "unit": "ns/op",
            "extra": "1596726 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1596726 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1596726 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2231,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "532144 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2231,
            "unit": "ns/op",
            "extra": "532144 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "532144 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "532144 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 2678,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "427302 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 2678,
            "unit": "ns/op",
            "extra": "427302 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "427302 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "427302 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5c0734ae7b101ab5ac4c44cc4c423f5dba50e40",
          "message": "build(deps): bump actions/setup-go from 6 to 7 (#11)\n\nBumps [actions/setup-go](https://github.com/actions/setup-go) from 6 to 7.\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T19:49:04-07:00",
          "tree_id": "976160adc73c3646698c7672375e3f0b9f5e1967",
          "url": "https://github.com/neilotoole/fifomu/commit/c5c0734ae7b101ab5ac4c44cc4c423f5dba50e40"
        },
        "date": 1795056601821,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.317,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "225525224 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.317,
            "unit": "ns/op",
            "extra": "225525224 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "225525224 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "225525224 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 268.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4391967 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 268.1,
            "unit": "ns/op",
            "extra": "4391967 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4391967 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4391967 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 127.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9513676 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 127.1,
            "unit": "ns/op",
            "extra": "9513676 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9513676 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9513676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.196,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "536481604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.196,
            "unit": "ns/op",
            "extra": "536481604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "536481604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "536481604 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.317,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "225640568 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.317,
            "unit": "ns/op",
            "extra": "225640568 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "225640568 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "225640568 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 7.504,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "159491313 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 7.504,
            "unit": "ns/op",
            "extra": "159491313 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "159491313 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "159491313 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 15.76,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "76013583 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 15.76,
            "unit": "ns/op",
            "extra": "76013583 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "76013583 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "76013583 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 213.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5604828 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 213.4,
            "unit": "ns/op",
            "extra": "5604828 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5604828 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5604828 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 411.2,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2917618 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 411.2,
            "unit": "ns/op",
            "extra": "2917618 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2917618 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2917618 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 112.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11116780 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 112.6,
            "unit": "ns/op",
            "extra": "11116780 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11116780 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11116780 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 218.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5490150 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 218.3,
            "unit": "ns/op",
            "extra": "5490150 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5490150 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5490150 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 397.4,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3006414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 397.4,
            "unit": "ns/op",
            "extra": "3006414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3006414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3006414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 49.96,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "23856696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 49.96,
            "unit": "ns/op",
            "extra": "23856696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "23856696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "23856696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 251.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4617782 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 251.1,
            "unit": "ns/op",
            "extra": "4617782 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4617782 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4617782 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 457.6,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2590416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 457.6,
            "unit": "ns/op",
            "extra": "2590416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2590416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2590416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 110.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11510379 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 110.4,
            "unit": "ns/op",
            "extra": "11510379 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11510379 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11510379 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 258.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4543825 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 258.7,
            "unit": "ns/op",
            "extra": "4543825 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4543825 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4543825 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 459.7,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2580319 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 459.7,
            "unit": "ns/op",
            "extra": "2580319 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2580319 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2580319 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 289.8,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4141886 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 289.8,
            "unit": "ns/op",
            "extra": "4141886 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4141886 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4141886 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 812.8,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1439848 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 812.8,
            "unit": "ns/op",
            "extra": "1439848 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1439848 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1439848 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1149,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1149,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1043,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1043,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2418,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "494186 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2418,
            "unit": "ns/op",
            "extra": "494186 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "494186 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "494186 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3011,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "398820 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3011,
            "unit": "ns/op",
            "extra": "398820 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "398820 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "398820 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "distinct": true,
          "id": "5bdee9c896258282f992fe10a4892a830d4f4bc7",
          "message": "Ignore docs/ directory",
          "timestamp": "2026-11-18T20:26:48-07:00",
          "tree_id": "bef1c18dd20db6f0467effb43da66c06e26f7749",
          "url": "https://github.com/neilotoole/fifomu/commit/5bdee9c896258282f992fe10a4892a830d4f4bc7"
        },
        "date": 1795058858371,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.325,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "223205115 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.325,
            "unit": "ns/op",
            "extra": "223205115 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "223205115 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "223205115 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 269.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4491056 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 269.9,
            "unit": "ns/op",
            "extra": "4491056 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4491056 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4491056 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 120.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9731625 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 120.4,
            "unit": "ns/op",
            "extra": "9731625 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9731625 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9731625 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.196,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "548330466 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.196,
            "unit": "ns/op",
            "extra": "548330466 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "548330466 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "548330466 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.333,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "207669688 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.333,
            "unit": "ns/op",
            "extra": "207669688 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "207669688 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "207669688 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 7.495,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "159015406 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 7.495,
            "unit": "ns/op",
            "extra": "159015406 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "159015406 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "159015406 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 15.77,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "78517556 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 15.77,
            "unit": "ns/op",
            "extra": "78517556 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "78517556 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "78517556 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 212.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5667721 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 212.4,
            "unit": "ns/op",
            "extra": "5667721 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5667721 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5667721 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 419.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2844633 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 419.8,
            "unit": "ns/op",
            "extra": "2844633 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2844633 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2844633 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 107.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11121956 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 107.6,
            "unit": "ns/op",
            "extra": "11121956 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11121956 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11121956 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 221.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 221.9,
            "unit": "ns/op",
            "extra": "5336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 402,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3009885 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 402,
            "unit": "ns/op",
            "extra": "3009885 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3009885 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3009885 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 50.54,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "23453016 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 50.54,
            "unit": "ns/op",
            "extra": "23453016 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "23453016 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "23453016 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 258,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4721725 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 258,
            "unit": "ns/op",
            "extra": "4721725 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4721725 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4721725 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 470.4,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2511589 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 470.4,
            "unit": "ns/op",
            "extra": "2511589 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2511589 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2511589 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 103.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11745414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 103.5,
            "unit": "ns/op",
            "extra": "11745414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11745414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11745414 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 262,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4799648 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 262,
            "unit": "ns/op",
            "extra": "4799648 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4799648 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4799648 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 471.7,
            "unit": "ns/op\t     175 B/op\t       3 allocs/op",
            "extra": "2550426 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 471.7,
            "unit": "ns/op",
            "extra": "2550426 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2550426 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2550426 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 290.2,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4145110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 290.2,
            "unit": "ns/op",
            "extra": "4145110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4145110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4145110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 821.6,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1451276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 821.6,
            "unit": "ns/op",
            "extra": "1451276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1451276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1451276 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1051,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1051,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 899.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1338204 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 899.6,
            "unit": "ns/op",
            "extra": "1338204 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1338204 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1338204 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2589,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "449934 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2589,
            "unit": "ns/op",
            "extra": "449934 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "449934 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "449934 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3306,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "350432 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3306,
            "unit": "ns/op",
            "extra": "350432 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "350432 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "350432 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "distinct": true,
          "id": "d299c8829ba5070b06bf37d137f1d8dee909a7b3",
          "message": "README: link benchmark trend charts and explain CI benchmarks",
          "timestamp": "2026-11-18T20:34:42-07:00",
          "tree_id": "b6e4d51575cc75a8740f83b329133c872a86da86",
          "url": "https://github.com/neilotoole/fifomu/commit/d299c8829ba5070b06bf37d137f1d8dee909a7b3"
        },
        "date": 1795059336241,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.322,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "225267692 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.322,
            "unit": "ns/op",
            "extra": "225267692 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "225267692 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "225267692 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 286.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4230393 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 286.2,
            "unit": "ns/op",
            "extra": "4230393 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4230393 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4230393 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 123.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9553540 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 123.9,
            "unit": "ns/op",
            "extra": "9553540 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9553540 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9553540 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.197,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "547333464 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.197,
            "unit": "ns/op",
            "extra": "547333464 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "547333464 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "547333464 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.318,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "223359758 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.318,
            "unit": "ns/op",
            "extra": "223359758 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "223359758 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "223359758 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 7.511,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "159831073 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 7.511,
            "unit": "ns/op",
            "extra": "159831073 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "159831073 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "159831073 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 14.78,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "81339493 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 14.78,
            "unit": "ns/op",
            "extra": "81339493 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "81339493 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "81339493 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 229.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5230549 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 229.5,
            "unit": "ns/op",
            "extra": "5230549 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5230549 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5230549 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 443,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2705678 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 443,
            "unit": "ns/op",
            "extra": "2705678 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2705678 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2705678 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 106,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11606402 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 106,
            "unit": "ns/op",
            "extra": "11606402 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11606402 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11606402 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 229.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5250736 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 229.3,
            "unit": "ns/op",
            "extra": "5250736 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5250736 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5250736 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 425.9,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2803201 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 425.9,
            "unit": "ns/op",
            "extra": "2803201 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2803201 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2803201 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 51.05,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "23071419 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 51.05,
            "unit": "ns/op",
            "extra": "23071419 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "23071419 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "23071419 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 285.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4041330 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 285.4,
            "unit": "ns/op",
            "extra": "4041330 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4041330 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4041330 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 514.1,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2204142 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 514.1,
            "unit": "ns/op",
            "extra": "2204142 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2204142 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2204142 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 92.82,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "14027587 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 92.82,
            "unit": "ns/op",
            "extra": "14027587 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "14027587 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "14027587 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 273.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4273759 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 273.2,
            "unit": "ns/op",
            "extra": "4273759 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4273759 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4273759 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 545,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2455917 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 545,
            "unit": "ns/op",
            "extra": "2455917 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2455917 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2455917 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 293.9,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4012137 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 293.9,
            "unit": "ns/op",
            "extra": "4012137 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4012137 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4012137 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 915.7,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1283055 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 915.7,
            "unit": "ns/op",
            "extra": "1283055 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1283055 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1283055 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1076,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1076,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 902.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1318315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 902.7,
            "unit": "ns/op",
            "extra": "1318315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1318315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1318315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2602,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "392085 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2602,
            "unit": "ns/op",
            "extra": "392085 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "392085 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "392085 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3175,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "362286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3175,
            "unit": "ns/op",
            "extra": "362286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "362286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "362286 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a5bdce0abbb8976e4291bc9db1d29a7a3def4c0",
          "message": "build(deps): bump golang.org/x/sync from 0.22.0 to 0.25.0 (#13)\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.22.0 to 0.25.0.\n- [Commits](https://github.com/golang/sync/compare/v0.22.0...v0.25.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-version: 0.25.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-28T17:09:48-07:00",
          "tree_id": "74c0f512de0f2697c8cb4fc4d5b6a1336589febe",
          "url": "https://github.com/neilotoole/fifomu/commit/4a5bdce0abbb8976e4291bc9db1d29a7a3def4c0"
        },
        "date": 1795911050205,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.167,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "232106275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.167,
            "unit": "ns/op",
            "extra": "232106275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "232106275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "232106275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 279,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4459682 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 279,
            "unit": "ns/op",
            "extra": "4459682 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4459682 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4459682 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 122.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9775743 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 122.8,
            "unit": "ns/op",
            "extra": "9775743 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9775743 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9775743 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.223,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "542885290 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.223,
            "unit": "ns/op",
            "extra": "542885290 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "542885290 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "542885290 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.329,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "215767574 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.329,
            "unit": "ns/op",
            "extra": "215767574 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "215767574 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "215767574 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 7.521,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "159827508 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 7.521,
            "unit": "ns/op",
            "extra": "159827508 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "159827508 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "159827508 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 15.35,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "75982408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 15.35,
            "unit": "ns/op",
            "extra": "75982408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "75982408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "75982408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 230.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5216910 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 230.5,
            "unit": "ns/op",
            "extra": "5216910 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5216910 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5216910 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 423.3,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2859901 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 423.3,
            "unit": "ns/op",
            "extra": "2859901 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2859901 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2859901 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 104.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11698489 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 104.9,
            "unit": "ns/op",
            "extra": "11698489 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11698489 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11698489 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 233.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5136265 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 233.7,
            "unit": "ns/op",
            "extra": "5136265 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5136265 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5136265 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 407.1,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2925200 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 407.1,
            "unit": "ns/op",
            "extra": "2925200 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2925200 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2925200 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 51.79,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "23199865 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 51.79,
            "unit": "ns/op",
            "extra": "23199865 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "23199865 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "23199865 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 282.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4411802 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 282.6,
            "unit": "ns/op",
            "extra": "4411802 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4411802 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4411802 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 463.1,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2644840 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 463.1,
            "unit": "ns/op",
            "extra": "2644840 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2644840 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2644840 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 60.42,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "18680600 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 60.42,
            "unit": "ns/op",
            "extra": "18680600 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "18680600 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "18680600 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 273,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4178181 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 273,
            "unit": "ns/op",
            "extra": "4178181 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4178181 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4178181 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 456,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2654248 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 456,
            "unit": "ns/op",
            "extra": "2654248 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2654248 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2654248 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 292.1,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4129411 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 292.1,
            "unit": "ns/op",
            "extra": "4129411 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4129411 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4129411 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 876.4,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1360656 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 876.4,
            "unit": "ns/op",
            "extra": "1360656 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1360656 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1360656 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1089,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1089,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 894.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1331206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 894.6,
            "unit": "ns/op",
            "extra": "1331206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1331206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1331206 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2486,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "453373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2486,
            "unit": "ns/op",
            "extra": "453373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "453373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "453373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3111,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "378681 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3111,
            "unit": "ns/op",
            "extra": "378681 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "378681 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "378681 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "Neil O'Toole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dd31b7524e87b6bc8a55be3f8f4dc8db49a4f3f",
          "message": "Switch impl to ticket mechanism (#12)\n\nReplace the mutex implementation with a ticket lock. Lock and LockContext\ntake a ticket from an atomic counter as their first step, and the mutex is\ngranted strictly in ticket order.\n\nPreviously a caller's place was fixed only once it joined the waiter queue,\nso under contention a later caller could join ahead of it and acquire the\nmutex first.\n\nThe API is unchanged, but three behaviors differ:\n\n- TryLock returns false if an earlier caller is part-way through Lock or\n  LockContext, even if the mutex is momentarily free.\n- Lock and LockContext wait behind such a caller.\n- LockContext(nil) always panics.\n\nAlso:\n\n- Add a model checker for the locking code, plus ticket, scenario, branch\n  and misuse tests.\n- Add tools/overtake, which measures how often a waiter is overtaken.\n- Add a soak workflow, and run CI on Go 1.26 and stable.\n- Restructure the README and add a changelog.\n- Add LICENSE-go for the parts adapted from Go.",
          "timestamp": "2026-11-29T10:56:27-07:00",
          "tree_id": "3cd155018ac13ea5b6f99fc5cbfd695959cca22e",
          "url": "https://github.com/neilotoole/fifomu/commit/3dd31b7524e87b6bc8a55be3f8f4dc8db49a4f3f"
        },
        "date": 1795975042225,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.814,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "208951915 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.814,
            "unit": "ns/op",
            "extra": "208951915 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "208951915 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "208951915 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 238.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5018275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 238.4,
            "unit": "ns/op",
            "extra": "5018275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5018275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5018275 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 120.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9989991 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 120.3,
            "unit": "ns/op",
            "extra": "9989991 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9989991 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9989991 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 6.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "195733430 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 6.2,
            "unit": "ns/op",
            "extra": "195733430 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "195733430 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "195733430 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.824,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "206004357 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.824,
            "unit": "ns/op",
            "extra": "206004357 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "206004357 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "206004357 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 12.46,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "95916613 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 12.46,
            "unit": "ns/op",
            "extra": "95916613 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "95916613 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "95916613 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 57.92,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "19878428 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 57.92,
            "unit": "ns/op",
            "extra": "19878428 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "19878428 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "19878428 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 210.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5664844 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 210.4,
            "unit": "ns/op",
            "extra": "5664844 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5664844 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5664844 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 297.6,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "4033749 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 297.6,
            "unit": "ns/op",
            "extra": "4033749 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "4033749 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "4033749 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 115.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10309371 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 115.2,
            "unit": "ns/op",
            "extra": "10309371 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10309371 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10309371 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 214.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5603496 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 214.7,
            "unit": "ns/op",
            "extra": "5603496 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5603496 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5603496 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 300.9,
            "unit": "ns/op\t     175 B/op\t       3 allocs/op",
            "extra": "3987859 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 300.9,
            "unit": "ns/op",
            "extra": "3987859 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3987859 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3987859 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 67.21,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "17857717 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 67.21,
            "unit": "ns/op",
            "extra": "17857717 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "17857717 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "17857717 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 233.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5144743 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 233.4,
            "unit": "ns/op",
            "extra": "5144743 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5144743 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5144743 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 333.3,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3589729 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 333.3,
            "unit": "ns/op",
            "extra": "3589729 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3589729 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3589729 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 128.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9542424 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 128.3,
            "unit": "ns/op",
            "extra": "9542424 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9542424 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9542424 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 237,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5052393 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 237,
            "unit": "ns/op",
            "extra": "5052393 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5052393 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5052393 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 330.5,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3614288 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 330.5,
            "unit": "ns/op",
            "extra": "3614288 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3614288 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3614288 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 311,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "3899422 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 311,
            "unit": "ns/op",
            "extra": "3899422 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "3899422 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3899422 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 956.9,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1245895 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 956.9,
            "unit": "ns/op",
            "extra": "1245895 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1245895 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1245895 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1037,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1037,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1077,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1077,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2551,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "464103 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2551,
            "unit": "ns/op",
            "extra": "464103 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "464103 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "464103 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3077,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "389575 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3077,
            "unit": "ns/op",
            "extra": "389575 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "389575 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "389575 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "neilotoole@apache.org",
            "name": "neilotoole",
            "username": "neilotoole"
          },
          "distinct": true,
          "id": "e9936ac0bbb4bb5a031ac33bf41e4983d577ce4a",
          "message": "README: date the v0.3.0 changelog entry",
          "timestamp": "2026-11-29T11:33:23-07:00",
          "tree_id": "3d7b09b4e9d0c52db4dd2be6ef1d12a88786d985",
          "url": "https://github.com/neilotoole/fifomu/commit/e9936ac0bbb4bb5a031ac33bf41e4983d577ce4a"
        },
        "date": 1795977256919,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.734,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "209295286 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.734,
            "unit": "ns/op",
            "extra": "209295286 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "209295286 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "209295286 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 240.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5011614 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 240.8,
            "unit": "ns/op",
            "extra": "5011614 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5011614 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5011614 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 119.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10002855 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 119.8,
            "unit": "ns/op",
            "extra": "10002855 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10002855 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10002855 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 6.149,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "193759444 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 6.149,
            "unit": "ns/op",
            "extra": "193759444 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "193759444 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "193759444 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.815,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "204905397 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.815,
            "unit": "ns/op",
            "extra": "204905397 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "204905397 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "204905397 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 12.49,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "87291879 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 12.49,
            "unit": "ns/op",
            "extra": "87291879 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "87291879 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "87291879 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 61.67,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "18929972 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 61.67,
            "unit": "ns/op",
            "extra": "18929972 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "18929972 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "18929972 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 210.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5729636 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 210.4,
            "unit": "ns/op",
            "extra": "5729636 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5729636 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5729636 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 296.5,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "4062423 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 296.5,
            "unit": "ns/op",
            "extra": "4062423 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "4062423 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "4062423 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 164.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7593457 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 164.7,
            "unit": "ns/op",
            "extra": "7593457 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7593457 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7593457 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 212.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5641408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 212.1,
            "unit": "ns/op",
            "extra": "5641408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5641408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5641408 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 296,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "4043824 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 296,
            "unit": "ns/op",
            "extra": "4043824 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "4043824 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "4043824 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 72.34,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15782805 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 72.34,
            "unit": "ns/op",
            "extra": "15782805 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15782805 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15782805 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 231.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5182172 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 231.5,
            "unit": "ns/op",
            "extra": "5182172 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5182172 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5182172 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 329.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3636450 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 329.8,
            "unit": "ns/op",
            "extra": "3636450 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3636450 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3636450 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 173.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6941527 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 173.1,
            "unit": "ns/op",
            "extra": "6941527 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6941527 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6941527 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 235.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5110588 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 235.5,
            "unit": "ns/op",
            "extra": "5110588 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5110588 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5110588 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 329.6,
            "unit": "ns/op\t     176 B/op\t       3 allocs/op",
            "extra": "3629198 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 329.6,
            "unit": "ns/op",
            "extra": "3629198 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 176,
            "unit": "B/op",
            "extra": "3629198 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3629198 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 313.3,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "3889344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 313.3,
            "unit": "ns/op",
            "extra": "3889344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "3889344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3889344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 971.4,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1261651 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 971.4,
            "unit": "ns/op",
            "extra": "1261651 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1261651 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1261651 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1059,
            "unit": "ns/op\t      56 B/op\t       1 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1059,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1079,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1079,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2529,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "469106 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2529,
            "unit": "ns/op",
            "extra": "469106 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "469106 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "469106 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3014,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "388344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3014,
            "unit": "ns/op",
            "extra": "388344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "388344 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "388344 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "Neil O'Toole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21cb628d81e88ef58764959b6771d55329872157",
          "message": "ci: compare PR benchmarks against the merge base; harden the workflow (#14)\n\n- bench-compare benchmarked the PR's base.sha against its head commit, so\n  any change made on master after the PR branched was counted, reversed,\n  against the PR. It now benchmarks the PR's test merge commit (what\n  build-test runs) against that commit's first parent, which differ by\n  exactly the PR's changes.\n- Give each master push its own concurrency group, keyed by commit. In a\n  shared group GitHub replaces a pending run when a newer one arrives,\n  dropping a merge commit's test result and benchmark data point.\n- Pin github-action-benchmark to a commit SHA (v1.22.2), since the bench\n  job has write access, and pin benchstat to a fixed version.\n- Run lint on Go 1.27, the Go version golangci-lint v2.15.0 is built\n  with, rather than stable, so a new Go minor can't break lint on every\n  PR before golangci-lint catches up.",
          "timestamp": "2026-11-29T19:28:22-07:00",
          "tree_id": "a0502fe498a27e8624f80ab5f660c1a8425b23b5",
          "url": "https://github.com/neilotoole/fifomu/commit/21cb628d81e88ef58764959b6771d55329872157"
        },
        "date": 1796005753016,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 5.391,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "225790647 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 5.391,
            "unit": "ns/op",
            "extra": "225790647 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "225790647 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "225790647 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 237.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5133780 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 237.5,
            "unit": "ns/op",
            "extra": "5133780 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5133780 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5133780 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 111.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10754659 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 111.6,
            "unit": "ns/op",
            "extra": "10754659 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10754659 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10754659 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 5.664,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "210979944 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 5.664,
            "unit": "ns/op",
            "extra": "210979944 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "210979944 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "210979944 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 5.432,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "220857705 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 5.432,
            "unit": "ns/op",
            "extra": "220857705 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "220857705 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "220857705 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 13.34,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "96484257 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 13.34,
            "unit": "ns/op",
            "extra": "96484257 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "96484257 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "96484257 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 52.78,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "21510554 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 52.78,
            "unit": "ns/op",
            "extra": "21510554 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "21510554 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "21510554 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 207.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5930635 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 207.7,
            "unit": "ns/op",
            "extra": "5930635 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5930635 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5930635 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 305.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3513477 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 305.8,
            "unit": "ns/op",
            "extra": "3513477 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3513477 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3513477 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 139.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8455676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 139.2,
            "unit": "ns/op",
            "extra": "8455676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8455676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8455676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 202.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5842138 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 202.5,
            "unit": "ns/op",
            "extra": "5842138 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5842138 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5842138 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 291.2,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "4163286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 291.2,
            "unit": "ns/op",
            "extra": "4163286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "4163286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "4163286 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 60.28,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "19032421 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 60.28,
            "unit": "ns/op",
            "extra": "19032421 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "19032421 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "19032421 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 222.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5424267 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 222.6,
            "unit": "ns/op",
            "extra": "5424267 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5424267 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5424267 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 340.4,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3700077 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 340.4,
            "unit": "ns/op",
            "extra": "3700077 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3700077 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3700077 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 149.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7950315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 149.7,
            "unit": "ns/op",
            "extra": "7950315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7950315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7950315 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 228.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5299416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 228.7,
            "unit": "ns/op",
            "extra": "5299416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5299416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5299416 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 324.4,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "3667916 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 324.4,
            "unit": "ns/op",
            "extra": "3667916 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "3667916 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "3667916 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 289.8,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "4170262 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 289.8,
            "unit": "ns/op",
            "extra": "4170262 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "4170262 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4170262 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 813.3,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1531226 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 813.3,
            "unit": "ns/op",
            "extra": "1531226 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1531226 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1531226 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 967.1,
            "unit": "ns/op\t      56 B/op\t       1 allocs/op",
            "extra": "1375234 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 967.1,
            "unit": "ns/op",
            "extra": "1375234 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "1375234 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1375234 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1123,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1123,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 2988,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "483445 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 2988,
            "unit": "ns/op",
            "extra": "483445 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "483445 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "483445 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 2660,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "395296 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 2660,
            "unit": "ns/op",
            "extra": "395296 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "395296 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "395296 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "neilotoole@apache.org",
            "name": "Neil O'Toole",
            "username": "neilotoole"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bbaf8d9dbc4a13a62b8d35ca1c4f0eef644c71c",
          "message": "LockContext: wait like Lock when ctx can never be canceled (#15)\n\nWhen ctx.Done() is nil (context.Background and the like), the ctx case\nin lockContextSlow's select can never fire, but the select still costs\nmore than a plain receive. Wait on the waiter channel directly instead.\n\nContended LockContext with context.Background() now costs the same as\nLock: 199.9 ns -> 175.9 ns (-12%) on an M1 Max, against 177.0 ns for\nLock. Cancellable contexts are unaffected.\n\n- Add BenchmarkLockContext_ContendedCancelable, since the existing\n  contended benchmark uses context.Background() and so no longer\n  measures the select.\n- README: correct the LockContext performance note, which was really\n  the context.Background() figure, and add a changelog entry.",
          "timestamp": "2026-11-30T22:45:15-07:00",
          "tree_id": "746f4a69866354a067cc79d2e9bef3b253875a9c",
          "url": "https://github.com/neilotoole/fifomu/commit/8bbaf8d9dbc4a13a62b8d35ca1c4f0eef644c71c"
        },
        "date": 1796103967121,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLockContext_FastPath",
            "value": 2.517,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "469131156 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - ns/op",
            "value": 2.517,
            "unit": "ns/op",
            "extra": "469131156 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "469131156 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_FastPath - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "469131156 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended",
            "value": 268.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4699514 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - ns/op",
            "value": 268.1,
            "unit": "ns/op",
            "extra": "4699514 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4699514 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Contended - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4699514 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_ContendedCancelable",
            "value": 391,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3009183 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_ContendedCancelable - ns/op",
            "value": 391,
            "unit": "ns/op",
            "extra": "3009183 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_ContendedCancelable - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3009183 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_ContendedCancelable - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3009183 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel",
            "value": 146.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8279151 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - ns/op",
            "value": 146.7,
            "unit": "ns/op",
            "extra": "8279151 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8279151 times\n4 procs"
          },
          {
            "name": "BenchmarkLockContext_Cancel - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8279151 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib",
            "value": 2.216,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "531803744 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - ns/op",
            "value": 2.216,
            "unit": "ns/op",
            "extra": "531803744 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "531803744 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "531803744 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu",
            "value": 2.519,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "478243990 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - ns/op",
            "value": 2.519,
            "unit": "ns/op",
            "extra": "478243990 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "478243990 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "478243990 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu",
            "value": 8.034,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "149687924 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - ns/op",
            "value": 8.034,
            "unit": "ns/op",
            "extra": "149687924 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "149687924 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexUncontended/semaphoreMu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "149687924 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib",
            "value": 15.24,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "80997614 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - ns/op",
            "value": 15.24,
            "unit": "ns/op",
            "extra": "80997614 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "80997614 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "80997614 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu",
            "value": 277.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4503529 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - ns/op",
            "value": 277.4,
            "unit": "ns/op",
            "extra": "4503529 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4503529 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4503529 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu",
            "value": 456,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2658182 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - ns/op",
            "value": 456,
            "unit": "ns/op",
            "extra": "2658182 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2658182 times\n4 procs"
          },
          {
            "name": "BenchmarkMutex/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2658182 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib",
            "value": 96.17,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12516880 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - ns/op",
            "value": 96.17,
            "unit": "ns/op",
            "extra": "12516880 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12516880 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12516880 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu",
            "value": 256.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4673253 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - ns/op",
            "value": 256.4,
            "unit": "ns/op",
            "extra": "4673253 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4673253 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4673253 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu",
            "value": 417,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2823546 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - ns/op",
            "value": 417,
            "unit": "ns/op",
            "extra": "2823546 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2823546 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2823546 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib",
            "value": 52.89,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "22749133 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - ns/op",
            "value": 52.89,
            "unit": "ns/op",
            "extra": "22749133 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "22749133 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "22749133 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu",
            "value": 314.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3785769 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - ns/op",
            "value": 314.6,
            "unit": "ns/op",
            "extra": "3785769 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3785769 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3785769 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu",
            "value": 506.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2462110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - ns/op",
            "value": 506.8,
            "unit": "ns/op",
            "extra": "2462110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2462110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWork/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2462110 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib",
            "value": 104.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12012750 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - ns/op",
            "value": 104.1,
            "unit": "ns/op",
            "extra": "12012750 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12012750 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12012750 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu",
            "value": 302.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3804696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - ns/op",
            "value": 302.1,
            "unit": "ns/op",
            "extra": "3804696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3804696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3804696 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu",
            "value": 485.8,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "2545951 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - ns/op",
            "value": 485.8,
            "unit": "ns/op",
            "extra": "2545951 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "2545951 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexWorkSlack/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2545951 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib",
            "value": 295.6,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "3990931 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - ns/op",
            "value": 295.6,
            "unit": "ns/op",
            "extra": "3990931 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "3990931 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3990931 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu",
            "value": 939,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "1264482 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - ns/op",
            "value": 939,
            "unit": "ns/op",
            "extra": "1264482 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "1264482 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1264482 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu",
            "value": 1236,
            "unit": "ns/op\t      55 B/op\t       1 allocs/op",
            "extra": "1028932 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - ns/op",
            "value": 1236,
            "unit": "ns/op",
            "extra": "1028932 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - B/op",
            "value": 55,
            "unit": "B/op",
            "extra": "1028932 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexNoSpin/semaphoreMu - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1028932 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib",
            "value": 1323,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "894676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - ns/op",
            "value": 1323,
            "unit": "ns/op",
            "extra": "894676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "894676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/stdlib - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "894676 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu",
            "value": 3852,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - ns/op",
            "value": 3852,
            "unit": "ns/op",
            "extra": "336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/fifomu - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "336373 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu",
            "value": 3785,
            "unit": "ns/op\t     175 B/op\t       2 allocs/op",
            "extra": "298570 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - ns/op",
            "value": 3785,
            "unit": "ns/op",
            "extra": "298570 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - B/op",
            "value": 175,
            "unit": "B/op",
            "extra": "298570 times\n4 procs"
          },
          {
            "name": "BenchmarkMutexSpin/semaphoreMu - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "298570 times\n4 procs"
          }
        ]
      }
    ]
  }
}