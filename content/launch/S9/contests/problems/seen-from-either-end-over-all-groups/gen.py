import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    h = arr(n, 1, 10**6)
elif kind == "few":
    h = arr(n, 1, 3)
elif kind == "two":
    h = [rng.choice([5, 9]) for _ in range(n)]
elif kind == "equal":
    h = [rng.randint(1, 10**6)] * n
elif kind == "up":
    h = sorted(arr(n, 1, 10**6))
elif kind == "down":
    h = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "distinct":
    h = rng.sample(range(1, 10**6 + 1), n)
elif kind == "hill":
    half = sorted(rng.sample(range(1, 10**6), n))
    h = half[::2] + half[1::2][::-1]
elif kind == "valley":
    half = sorted(rng.sample(range(1, 10**6), n))
    h = half[::2][::-1] + half[1::2]
elif kind == "stairs":
    h = [10**6 - n + i + 1 for i in range(n)]
else:
    h = [10**6] * n
print(n)
print(*h)
