import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    if kind == "small":
        n, k = rng.randint(1, 40), rng.randint(1, 8)
    elif kind == "edge":
        k = rng.randint(1, 6)
        n = max(1, rng.randint(0, 6) * (k + 1) + rng.randint(0, 2))
    elif kind == "bigk":
        n = rng.randint(1, 30)
        k = rng.randint(max(1, n - 2), n + 40)
    elif kind == "huge":
        n, k = rng.randint(10**17, 10**18), rng.randint(1, 10**6)
    elif kind == "near":
        k = rng.randint(10**8, 10**9)
        n = (10**17 // (k + 1) + rng.randint(0, 100)) * (k + 1) + rng.randint(0, 2)
    else:
        n, k = 10**18 - rng.randint(0, 5), 10**18 - rng.randint(0, 5)
    print(n, k)
