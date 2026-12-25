import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "any":
    k = rng.randint(1, n)
    s = rng.randint(1, n)
elif kind == "fits":
    k = rng.randint(1, max(1, (n - 1) // 2))
    s = rng.randint(2, max(2, n - 1))
elif kind == "tight":
    k = max(1, (n - 1) // 2)
    s = rng.choice((2, max(1, n - 1), min(n, 2 * rng.randint(1, k))))
elif kind == "over":
    k = min(n, n // 2 + 1)
    s = rng.randint(1, n)
elif kind == "edge":
    k = rng.randint(1, max(1, n // 3))
    s = rng.choice((1, n))
elif kind == "quarter":
    k = max(1, n // 4)
    s = n // 2
elif kind == "low":
    k = max(1, n // 3)
    s = rng.randint(2, 100)
else:
    k = rng.randint(1, 3)
    s = rng.randint(2, n - 1)
print(n, k, s)
