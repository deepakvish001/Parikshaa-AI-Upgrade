import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
lo, hi = n - 1, n * (n - 1) // 2
d = rng.randint(lo, hi)
if kind == "min":
    d = lo
elif kind == "max":
    d = hi
elif kind == "nearmin":
    d = lo + 1
elif kind == "nearmax":
    d = hi - 1
elif kind == "below":
    d = lo - 1
elif kind == "above":
    d = hi + 1
elif kind == "half":
    d = hi // 2
elif kind == "far":
    d = 10**10
print(n, max(0, d))
