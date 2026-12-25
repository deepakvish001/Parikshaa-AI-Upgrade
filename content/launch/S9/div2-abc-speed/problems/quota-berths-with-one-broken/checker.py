import sys


def stop(why):
    print(why)
    sys.exit(1)


n, k, s, b = map(int, open(sys.argv[1]).read().split())
want = open(sys.argv[2]).read().split()
try:
    got = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    stop("not an integer")
if want == ["-1"]:
    if got != [-1]:
        stop("no set exists, expected -1")
    sys.exit(0)
if len(got) != k:
    stop("expected exactly k berths")
if any(v < 1 or v > n for v in got):
    stop("a berth is out of range")
if b in got:
    stop("the broken berth is used")
if len(set(got)) != k:
    stop("a berth is used twice")
if sum(got) != s:
    stop("the sum is not s")
sys.exit(0)
