import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def door(i, off):
    return (i + off) % n + 1
if kind == "random":
    d = arr(n, 1, n)
elif kind == "same":
    x = rng.randint(1, n)
    d = [x] * n
elif kind == "home":
    off = rng.randrange(n)
    d = [door(i, off) for i in range(n)]
elif kind == "spread":
    d = [door(i, i) for i in range(n)]
elif kind == "two":
    p, q = rng.randrange(n), rng.randrange(n)
    d = [door(i, p if rng.random() < 0.5 else q) for i in range(n)]
elif kind == "opposite":
    p = rng.randrange(n)
    d = [door(i, p if i < n // 2 else p + n // 2) for i in range(n)]
elif kind == "cluster":
    p = rng.randrange(n)
    d = [door(i, p + rng.randint(0, 2)) for i in range(n)]
elif kind == "thirds":
    d = [door(i, (i % 3) * (n // 3)) for i in range(n)]
else:
    a, b = rng.randint(1, n), rng.randint(1, n)
    d = [rng.choice([a, b]) for i in range(n)]
print(n)
print(*d)
