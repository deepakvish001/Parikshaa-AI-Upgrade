import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
d = rng.randint(1, n - 1)
l = rng.randint(1, n)
if kind in ("good", "tight", "loose", "over", "under"):
    d = rng.randint(min(2, n - 1), n - 1)
    spare = n - d - 1
    half = max(1, d // 2)
    lo = (spare + half - 1) // half
    hi = spare
    extra = rng.randint(lo, hi) if lo <= hi else hi
    if kind == "tight":
        extra = lo
    elif kind == "loose":
        extra = hi
    elif kind == "over":
        extra = hi + 1
    elif kind == "under":
        extra = max(0, lo - 1)
    l = min(n, max(1, extra + 2))
elif kind == "line":
    d, l = n - 1, 2
elif kind == "star":
    d, l = min(2, n - 1), n - 1
elif kind == "bigtight":
    d = 200
    spare = n - d - 1
    l = (spare + 99) // 100 + 2
elif kind == "oneb":
    d = n * 2 // 3 + 1
    l = 3
elif kind == "many":
    d = 4
    l = (n - 5) * 2 // 3 + 2
elif kind == "short":
    d = 2
    l = n // 2
elif kind == "odd":
    d = 2 * (n // 5) + 1
    l = 5
print(n, d, l)
