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
    v, l = arr(n, 1, 3), arr(n, 1, 3)
elif kind == "binary":
    v, l = arr(n, 1, 2), arr(n, 1, 2)
elif kind == "distinct":
    v, l = perm(n), perm(n)
elif kind == "onevillage":
    v, l = [7] * n, arr(n, 1, n)
elif kind == "same":
    v, l = [10**9] * n, [10**9] * n
elif kind == "big":
    pool = [rng.randint(1, 10**9) for _ in range(max(1, n // 3))]
    v, l = [rng.choice(pool) for _ in range(n)], [rng.choice(pool) for _ in range(n)]
else:
    v = arr(n, 1, 50)
    l = v[:]
print(n)
print(*v)
print(*l)
