import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(1, n + 1):
    if kind == "full":
        lo, hi = 1, n
    elif kind == "one":
        lo = hi = 1
    elif kind == "fixed":
        lo = hi = min(n, 2)
    elif kind == "short":
        lo = rng.randint(1, min(n, 3))
        hi = min(n, lo + rng.randint(0, 2))
    elif kind == "far":
        lo = rng.randint(max(1, n // 2), n)
        hi = rng.randint(lo, n)
    elif kind == "tail":
        lo, hi = 1, n
        if i > n - n // 8 - 1 and i < n:
            lo = hi = 1
    elif kind == "gap":
        lo = rng.randint(1, max(1, n // 3))
        hi = min(n, lo + rng.randint(0, n // 4 + 1))
    else:
        lo = rng.randint(1, n)
        hi = rng.randint(lo, n)
    print(lo, hi)
