import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = A[3] if len(A) > 3 else 0
if k == 0:
    k = rng.randint(1, n)
if kind == "random":
    a = arr(n, -9, 9)
elif kind == "big":
    a = arr(n, -10**6, 10**6)
elif kind == "negative":
    a = arr(n, -10**6, -10**6 + 3)
elif kind == "one-odd":
    a = arr(n, 5, 9)
    a[rng.randrange(n)] = -rng.randint(5, 9)
elif kind == "zeros":
    a = arr(n, -2, 1)
    a = [0 if x == 1 else x for x in a]
elif kind == "allmax":
    a = [-10**6] * n
else:
    a = [rng.choice([-7, 7]) for _ in range(n)]
print(n, k)
print(*a)
