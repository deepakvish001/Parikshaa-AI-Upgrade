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
if kind == "two":
    g = arr(n, 1, 2)
elif kind == "few":
    g = arr(n, 1, 4)
elif kind == "many":
    g = arr(n, 1, 10**5)
elif kind == "distinct":
    g = perm(n)
elif kind == "same":
    g = [10**5] * n
elif kind == "pairs":
    g = [i // 2 + 1 for i in range(n)]
elif kind == "mirror":
    half = arr(n // 2, 1, max(1, n // 2))
    g = half + half[::-1] + [1] * (n - 2 * (n // 2))
elif kind == "ends":
    g = [2] * n
    g[0] = g[-1] = 1
else:
    g = arr(n, 1, max(1, int(n ** 0.5)))
print(n)
print(*g)
