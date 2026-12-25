import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "tiny":
    a, K = arr(n, 0, 7), rng.randint(0, 6)
elif kind == "bits":
    a, K = arr(n, 0, 1), 1
elif kind == "free":
    a, K = arr(n, 0, top), 0
elif kind == "low":
    a, K = arr(n, 0, top), rng.randint(1, 1 << 20)
elif kind == "mid":
    a, K = arr(n, 0, top), 1 << 29
elif kind == "high":
    a, K = arr(n, 0, top), top - rng.randint(0, 1000)
elif kind == "none":
    a, K = arr(n, 0, 1000), 1 << 29
elif kind == "exact":
    K = rng.randint(1, 15)
    a = [rng.choice((K, K, rng.randint(0, 15))) for _ in range(n)]
elif kind == "ties":
    K = 3
    a = [rng.choice((1, 2, 3, 0, 4)) for _ in range(n)]
elif kind == "full":
    a, K = [top] * n, top
else:
    a, K = [rng.choice((0, 0, 0, 5)) for _ in range(n)], 0
print(n, K)
print(*a)
