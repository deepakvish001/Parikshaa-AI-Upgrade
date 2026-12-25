import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    a = arr(n, -5, 5)
elif kind == "tiny":
    a = arr(n, -1, 1)
elif kind == "good":
    a = arr(n, 0, 6)
elif kind == "bad":
    a = arr(n, -6, -1)
elif kind == "zigzag":
    v = rng.randint(1, 4)
    a = [v if i % 2 else -v for i in range(n)]
elif kind == "front":
    a = [-rng.randint(3, 9)] + arr(n - 1, 0, 2)
elif kind == "back":
    a = arr(n - 1, 0, 2) + [-rng.randint(3, 9)]
elif kind == "random":
    a = arr(n, -big, big)
elif kind == "allmin":
    a = [-big] * n
elif kind == "allmax":
    a = [big] * n
elif kind == "halves":
    a = [big] * (n // 2) + [-big] * (n - n // 2)
elif kind == "ties":
    a = [rng.choice([-big, 0, big]) for _ in range(n)]
else:
    a = [-big] + [0] * (n - 1)
print(n)
print(*a)
