import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "wide":
    a = arr(n, 0, top)
elif kind == "same":
    a = [rng.randint(0, top)] * n
elif kind == "two":
    x, y = rng.randint(0, top), rng.randint(0, top)
    a = [rng.choice((x, y)) for _ in range(n)]
elif kind == "high":
    low = rng.randint(0, 255)
    a = [low + (rng.randint(0, 3) << 28) for _ in range(n)]
elif kind == "half":
    bit = rng.randint(27, 29)
    a = [(i % 2) << bit for i in range(n)]
else:
    a = [top - rng.randint(0, 200000) for _ in range(n)]
print(n)
print(*a)
