import sys
from math import gcd


def stop(why):
    print(why)
    sys.exit(1)


S, k, M = map(int, open(sys.argv[1]).read().split())
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
try:
    got = [int(x) for x in got]
except ValueError:
    stop("not an integer")
if want == ["-1"]:
    if got != [-1]:
        stop("no split exists, expected -1")
    sys.exit(0)
if len(got) != k + 1:
    stop("expected g and then k sizes")
g, sizes = got[0], got[1:]
if g != int(want[0]):
    stop("g is not the largest possible")
if any(x < 1 or x > M for x in sizes):
    stop("a bundle size is out of range")
if sum(sizes) != S:
    stop("the sizes do not add to S")
if any(x % g for x in sizes):
    stop("g does not divide every size")
sys.exit(0)
