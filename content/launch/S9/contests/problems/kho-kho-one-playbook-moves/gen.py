import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
p = rng.randint(1, max(1, n))
if kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "cheap":
    a, p = arr(n, 0, 15), 1
elif kind == "dear":
    a, p = arr(n, 0, 15), 100000
elif kind == "high":
    base = rng.choice((0, 1))
    a = [(rng.randint(0, 3) << 28) + base for _ in range(n)]
elif kind == "same":
    a = [rng.randint(0, top)] * n
elif kind == "rare":
    a, p = [0] * n, rng.randint(1, 100000)
    for _ in range(min(5, n)):
        a[rng.randrange(n)] |= 1 << rng.randint(0, 29)
elif kind == "common":
    a = [top] * n
    for _ in range(min(5, n)):
        a[rng.randrange(n)] &= ~(1 << rng.randint(0, 29))
else:
    a = arr(n, 0, top)
    p = rng.randint(n // 3, n // 2 + 2)
print(n, p)
print(*a)
