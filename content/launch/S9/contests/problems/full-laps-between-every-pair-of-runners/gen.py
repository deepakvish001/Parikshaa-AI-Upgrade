import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, top, kind = A[1], A[2], A[3], A[4]
print(n, L)
if kind == "same":
    d = [rng.randint(0, top)] * n
elif kind == "whole":
    d = [rng.randint(0, top // L) * L for _ in range(n)]
elif kind == "two":
    a, b = rng.randint(0, top), rng.randint(0, top)
    d = [rng.choice([a, b]) for _ in range(n)]
elif kind == "against":
    # farther runners have smaller leftovers
    step = max(1, top // max(1, L) // n)
    d = [min(top, i * step * L + max(0, L - 1 - i)) for i in range(n)]
    rng.shuffle(d)
elif kind == "halves":
    d = [0] * (n // 2) + [top] * (n - n // 2)
    rng.shuffle(d)
else:
    d = arr(n, 0, top)
print(*d)
