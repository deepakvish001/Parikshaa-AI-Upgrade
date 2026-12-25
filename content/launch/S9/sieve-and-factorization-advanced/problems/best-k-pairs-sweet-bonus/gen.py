import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind, mode = A[1], A[2], A[3], A[4]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "same":
    a = [top] * n
elif kind == "multiples":
    step = rng.choice([4, 6, 12, 30])
    a = [step * rng.randint(1, max(1, top // step)) for _ in range(n)]
elif kind == "two":
    a = [rng.choice([top, top // 2 or 1]) for _ in range(n)]
elif kind == "powers":
    a = [2 ** rng.randint(0, top.bit_length() - 1) for _ in range(n)]
elif kind == "few":
    pool = arr(rng.randint(2, 6), 1, top)
    a = [rng.choice(pool) for _ in range(n)]
else:
    g = max(1, top // 6)
    a = [rng.randint(1, top) for _ in range(n)]
    for i in range(n // 2):
        a[i] = g * rng.randint(1, 6)
    rng.shuffle(a)
total = n * (n - 1) // 2
if mode == "one":
    k = 1
elif mode == "all":
    k = total
elif mode == "most":
    k = max(1, total - rng.randint(0, n))
elif mode == "few":
    k = rng.randint(1, min(total, 2 * n))
else:
    k = rng.randint(1, total)
print(n, k)
print(*a)
