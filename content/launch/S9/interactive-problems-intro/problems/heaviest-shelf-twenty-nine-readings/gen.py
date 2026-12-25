import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    n = rng.randint(1, 6)
elif kind.startswith("small"):
    n = rng.randint(7, 60)
elif kind.startswith("fib"):
    u, v = 1, 1
    for _ in range(rng.randint(3, 25) if seed < 1000 and "big" not in kind else 28):
        u, v = v, u + v
    n = max(1, min(10**6, v + rng.randint(-2, 1)))
else:
    n = 10**6 - rng.randint(0, 5)
if kind.endswith("first"):
    p = 1
elif kind.endswith("last"):
    p = n
elif kind.endswith("nearend"):
    p = max(1, n - rng.randint(1, 3))
elif kind.endswith("high"):
    p = rng.randint(n - n // 4, n)
else:
    p = rng.randint(1, n)
if kind.endswith("mirror"):
    a = b = rng.randint(1, 1000)
    s = 0
else:
    a, b, s = rng.randint(1, 1000), rng.randint(1, 1000), rng.randint(0, 1000)
print(n, p, a, b, s)
