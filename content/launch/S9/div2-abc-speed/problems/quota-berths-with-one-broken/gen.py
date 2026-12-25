import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def span(n, k, b):
    vals = [v for v in range(1, n + 1) if v != b]
    return sum(vals[:k]), sum(vals[-k:])
if kind in ("small", "edge", "out", "one"):
    n = rng.randint(2, 11)
    k = 1 if kind == "one" else rng.randint(1, n - 1)
    b = rng.randint(1, n)
    lo, hi = span(n, k, b)
    if kind == "small":
        s = rng.randint(lo, hi)
    elif kind == "edge":
        s = rng.choice([lo, lo + 1, max(lo, hi - 1), hi])
    elif kind == "one":
        s = b if rng.random() < 0.5 else rng.randint(1, n)
    else:
        s = max(1, rng.choice([lo - 1, hi + 1]))
else:
    n = 100000
    if kind == "half":
        k, b = 50000, 50000
    elif kind == "rand":
        k, b = rng.randint(1, n - 1), rng.randint(1, n)
    elif kind == "lowb":
        k, b = rng.randint(30000, 70000), 1
    elif kind == "highb":
        k, b = rng.randint(30000, 70000), n
    elif kind == "full":
        k, b = n - 1, rng.randint(1, n)
    else:
        k, b = 50000, rng.randint(2, n - 1)
    lo, hi = span(n, k, b)
    if kind in ("top", "highb"):
        s = hi - rng.randint(0, 3)
    elif kind == "full":
        s = lo
    elif kind == "over":
        s = hi + 1
    else:
        s = rng.randint((lo + hi) // 2, hi)
print(n, k, s, b)
