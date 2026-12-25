import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, limit, kind = A[0], A[1], A[2]
if kind == "tiny":
    b = rng.randint(1, limit)
    n = rng.randint(1, b)
    m = rng.randint(0, n)
    k = rng.randint(0, m)
elif kind == "full":
    b = rng.randint(1, limit)
    n = b
    m = rng.randint(0, n)
    k = rng.randint(0, min(m, 2))
elif kind == "allres":
    b = rng.randint(1, limit)
    n = rng.randint(1, b)
    m = n
    k = rng.randint(0, min(m, 2))
elif kind == "nomatch":
    b = limit
    n = b - rng.randint(0, limit // 10)
    m = n - rng.randint(0, limit // 10)
    k = rng.choice([0, 1, 2])
elif kind == "max":
    b = n = m = limit
    k = rng.choice([0, 1])
elif kind == "spare":
    b = limit
    n = limit // 2
    m = n
    k = 0
else:
    b = limit
    n = rng.randint(limit // 2, b)
    m = rng.randint(n // 2, n)
    k = rng.randint(0, m // 100)
print(n, b, m, k)
