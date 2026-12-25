import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    shape = rng.choice(["row", "ring"])
    if kind in ("row", "ring"):
        shape, n, k = kind, rng.randint(1, 11), rng.randint(1, 6)
    elif kind == "one":
        n, k = rng.randint(1, 11), 1
    elif kind == "edge":
        k = rng.randint(2, 5)
        n = max(1, k + rng.randint(-1, 2))
    elif kind == "mix":
        n, k = rng.randint(1, 11), rng.randint(1, 12)
    elif kind == "huge":
        n, k = rng.randint(10**17, 10**18), rng.choice([1, 2, rng.randint(3, 10**18)])
    elif kind == "close":
        n = rng.randint(10**17, 10**18 - 5)
        k = n + rng.randint(-2, 2)
    else:
        n, k = 10**18 - rng.randint(0, 1), 1
    print(n, k, shape)
