// This is a separate module so that the measurement tool stays out of
// fifomu's own build, tests, coverage and dependencies.
module github.com/neilotoole/fifomu/tools/overtake

go 1.26.0

require (
	github.com/neilotoole/fifomu v0.0.0
	golang.org/x/sync v0.25.0
)

replace github.com/neilotoole/fifomu => ../..
