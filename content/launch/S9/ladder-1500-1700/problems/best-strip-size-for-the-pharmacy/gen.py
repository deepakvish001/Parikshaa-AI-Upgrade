import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, h, kind = A[1], A[2], A[3]
if kind == "small":
    a = arr(n, 1, 12)
elif kind == "mid":
    a = arr(n, 1, 200)
elif kind == "any":
    a = arr(n, 1, 100000)
elif kind == "multiples":
    base = rng.randint(2, 9) if n <= 100 else 360
    a = [base * rng.randint(1, 100000 // base if n > 100 else 12) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(1, 30) if n <= 100 else 100000] * n
elif kind == "high":
    a = arr(n, 99000, 100000)
else:
    a = [1] * (n - 1) + [100000]
print(n, h)
print(*a)
