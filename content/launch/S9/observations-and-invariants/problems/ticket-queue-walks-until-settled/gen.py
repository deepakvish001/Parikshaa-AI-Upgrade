import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 6)
elif kind == "big":
    a = arr(n, 0, 10**4)
elif kind == "down":
    a = sorted(arr(n, 0, 10**4), reverse=True)
elif kind == "up":
    a = sorted(arr(n, 0, 6))
elif kind == "front":
    a = [10**4] * (n // 2) + [0] * (n - n // 2)
elif kind == "near":
    a = [rng.randrange(3, 5) for _ in range(n)]
elif kind == "straddle":
    a = []
    base = 0
    while len(a) < n:
        k = rng.randrange(2, 8)
        block = [base] * k
        block[0] = base + 1
        a += block
        if rng.random() < 0.2:
            base += 1
    a = a[:n]
else:
    a = [10**4] + [0] * (n - 1)
print(n)
print(*a)
