import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "same":
    a = [top] * n
elif kind == "multiples":
    step = rng.choice([6, 10, 12, 35])
    a = [step * rng.randint(1, max(1, top // step)) for _ in range(n)]
elif kind == "hidden":
    a = [1] * n
    big = rng.randint(max(1, top // 2), top)
    i = rng.randint(1, max(1, n // 4))
    j = rng.randint(n - 1 - max(1, n // 4), n - 2)
    a[i] = big
    a[max(i + 1, j)] = big
elif kind == "shared":
    g = rng.randint(max(2, top // 50), max(2, top // 3))
    a = [rng.choice([1, 2, 3, 5, 7]) for _ in range(n)]
    for i in rng.sample(range(n), min(n, 2 + n // 20)):
        a[i] = g * rng.randint(1, max(1, top // g))
    a = [min(v, top) for v in a]
elif kind == "ends":
    a = [1] * n
    a[0] = a[-1] = top
else:
    pool = [v for v in range(2, top + 1) if all(v % p for p in range(2, int(v ** 0.5) + 1))]
    a = [rng.choice(pool) for _ in range(n)]
print(n)
print(*a)
