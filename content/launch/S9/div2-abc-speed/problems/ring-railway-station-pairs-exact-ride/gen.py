import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equal":
    g = A[3]
    gap = [g] * n
    total = g * n
    d = g * rng.randint(1, max(1, n // 2))
elif kind == "half":
    n -= n % 2
    half = arr(n // 2, 1, A[3])
    gap = half + half
    d = sum(half)
else:
    gap = arr(n, 1, A[3])
    total = sum(gap)
    if kind == "real":
        x, y = sorted(rng.sample(range(n), 2))
        way = sum(gap[x:y])
        d = min(way, total - way)
    elif kind == "far":
        x, y = sorted(rng.sample(range(n), 2))
        way = sum(gap[x:y])
        d = max(way, total - way)
    elif kind == "miss":
        d = rng.randint(1, total)
    else:
        d = max(1, total // 2)
print(n, d)
print(*gap)
