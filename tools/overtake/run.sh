#!/bin/sh
# Measures how often a waiter is overtaken, on two versions of fifomu and
# on two controls (sync.Mutex and a one-permit semaphore.Weighted).
#
# Usage: ./run.sh [NEW_REF [OLD_REF]]
#
#   NEW_REF  git ref of the version under test (default: HEAD)
#   OLD_REF  git ref to compare it with      (default: v0.2.0)
#
# Environment:
#
#   DUR  run time per configuration (default: 3s; the full matrix is 63 runs)
#   OUT  directory for the results  (default: ./results)
#
# The refs are checked out into temporary git worktrees, which are removed
# on exit. Run it on an otherwise idle machine. See README.md.
set -eu

here=$(cd "$(dirname "$0")" && pwd)
repo=$(git -C "$here" rev-parse --show-toplevel)
new=${1:-HEAD}
old=${2:-v0.2.0}
dur=${DUR:-3s}
out=${OUT:-$here/results}

work=$(mktemp -d)
cleanup() {
	git -C "$repo" worktree remove --force "$work/src-new" 2>/dev/null || true
	git -C "$repo" worktree remove --force "$work/src-old" 2>/dev/null || true
	rm -rf "$work"
}
trap cleanup EXIT

git -C "$repo" worktree add --detach "$work/src-new" "$new" >/dev/null
git -C "$repo" worktree add --detach "$work/src-old" "$old" >/dev/null
newsha=$(git -C "$work/src-new" rev-parse --short HEAD)
oldsha=$(git -C "$work/src-old" rev-parse --short HEAD)

# The instrumented copy: the new version's source plus LockT.
mkdir "$work/src-instr"
cp "$work/src-new/fifomu.go" "$work/src-new/list.go" "$work/src-new/go.mod" "$work/src-new/go.sum" "$work/src-instr/"
cp "$here/instr/lockt.go.txt" "$work/src-instr/lockt.go"

# build NAME SOURCE_DIR MAIN_FILE [go build flags...]
build() {
	name=$1 src=$2 main=$3
	shift 3
	dir="$work/build-$name"
	mkdir "$dir"
	cp "$main" "$dir/main.go"
	cat >"$dir/go.mod" <<MOD
module overtake

go 1.26.0

require github.com/neilotoole/fifomu v0.0.0

replace github.com/neilotoole/fifomu => $src
MOD
	(cd "$dir" && go mod tidy >/dev/null 2>&1 && go build "$@" -o "$work/overtake-$name" .)
}
build new "$work/src-new" "$here/main.go"
build old "$work/src-old" "$here/main.go"
build instr "$work/src-instr" "$here/instr/main.go" -tags fifomu_lockt

mkdir -p "$out"
primary="$out/primary.jsonl"
instr="$out/instr.jsonl"
: >"$primary"
: >"$instr"

# one PROCS BUILD IMPL LABEL CASE MODE WORKERS [flags...]
one() {
	p=$1 b=$2 i=$3 l=$4 c=$5 m=$6 w=$7
	shift 7
	GOMAXPROCS=$p "$work/overtake-$b" -label "$l" -impl "$i" -case "$c" -mode "$m" \
		-workers "$w" -dur "$dur" "$@" >>"$primary"
}
# all PROCS CASE MODE WORKERS [flags...]
all() {
	p=$1 c=$2 m=$3 w=$4
	shift 4
	one "$p" new fifomu "new" "$c" "$m" "$w" "$@"
	one "$p" old fifomu "old" "$c" "$m" "$w" "$@"
	one "$p" new sync "sync.Mutex" "$c" "$m" "$w" "$@"
	one "$p" new semaphore "semaphore" "$c" "$m" "$w" "$@"
}

echo "new: $new ($newsha)   old: $old ($oldsha)   $(go version)   $dur per run" >&2

# Natural runs: nothing is forced.
for p in 1 2 4 10; do
	for w in 1 4; do
		all "$p" greedy natural "$w"
	done
done
for p in 4 10; do
	all "$p" low-contention natural 1 -gap 2000 -hold 50 -agap 20000
done
for w in 1 4; do
	all 4 cpu-pressure natural "$w" -pressure 8
done

# A forced demonstration, for contrast: the waiter yields between its
# marker and Lock. This is not a natural frequency.
all 4 greedy forced-yield 1

# Secondary experiment: classify each overtake on the new version as
# before or after the waiter took its ticket.
for p in 1 2 4 10; do
	for w in 1 4; do
		GOMAXPROCS=$p "$work/overtake-instr" -workers "$w" -dur "$dur" >>"$instr"
	done
done
for w in 1 4; do
	GOMAXPROCS=4 "$work/overtake-instr" -workers "$w" -dur "$dur" -pressure 8 >>"$instr"
done
GOMAXPROCS=4 "$work/overtake-instr" -workers 1 -dur "$dur" -mode forced-yield >>"$instr"

"$work/overtake-new" -summarize "$primary"
echo
echo "Ticket classification on the new version ($instr):"
cat "$instr"
