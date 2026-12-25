import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "small":
    c = arr(n, 1, 4)
    L = rng.randint(1, 3)
elif kind == "many":
    c = arr(n, 1, 12)
    L = rng.randint(1, 4)
elif kind == "distinct":
    c = perm(n)
    L = rng.randint(1, min(3, n))
elif kind == "open":
    c = perm(n)
    L = 1
elif kind == "far":
    c = list(range(1, n + 1))
    L = 2
elif kind == "same":
    c = [7] * n
    L = 1
elif kind == "cycle":
    p = max(2, n // 3)
    c = [i % p + 1 for i in range(n)]
    L = max(1, p // 2)
elif kind == "large":
    c = arr(n, 1, 10**6)
    L = rng.randint(1, 20)
elif kind == "long":
    c = list(range(1, n + 1))
    for _ in range(3):
        c[rng.randrange(n)] = c[rng.randrange(n)]
    L = 100
else:
    c = arr(n, 1, 300)
    L = rng.randint(1, 5)
L = min(L, n)
print(n, L)
print(*c)
