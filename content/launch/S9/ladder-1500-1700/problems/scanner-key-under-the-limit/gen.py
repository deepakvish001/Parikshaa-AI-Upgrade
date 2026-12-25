import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    m = rng.randrange(0, 32)
    a = arr(n, 0, 31)
elif kind == "zero":
    m = 0
    a = arr(n, 0, 100)
elif kind == "tie":
    m = rng.randrange(0, 40)
    half = arr(n // 2, 0, 31)
    a = half + [v ^ rng.choice([5, 12, 31]) for v in half]
    a += [3] * (n - len(a))
elif kind == "mid":
    m = rng.randrange(20, 600)
    a = arr(n, 0, 700)
elif kind == "low":
    m = rng.choice([8, 16, 32, 64])
    a = [m + rng.randrange(0, 2) * rng.randrange(0, m) for _ in range(n)]
elif kind == "trap":
    m = 2 ** rng.randrange(3, 9)
    a = [rng.choice([0, 0, 1, m]) for _ in range(n)]
elif kind == "big":
    m = rng.randrange(top // 2, top + 1)
    a = arr(n, 0, top)
elif kind == "bigtrap":
    m = 1 << 29
    a = [0] * (n // 2 + 1) + [(1 << 29) - 1] * (n - n // 2 - 1)
    a = [v if rng.random() < 0.7 else 0 for v in a]
elif kind == "max":
    m = top
    a = [0] * n
else:
    m = top
    a = [rng.choice([top, top - 1, 1 << 29]) for _ in range(n)]
print(n, m)
print(*a)
