import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
c = A[3]
if kind == "random":
    col = arr(n, 0, c - 1)
elif kind == "zero":
    col = [0] * n
elif kind == "same":
    col = [rng.randint(1, c - 1)] * n
elif kind == "ones":
    col = [1] * n
elif kind == "top":
    col = [c - 1] * n
elif kind == "last":
    col = [0] * (n - 1) + [rng.randint(1, c - 1)]
elif kind == "prime":
    col = [0] + [1] * (n - 1)
print(n, c)
print(*col)
