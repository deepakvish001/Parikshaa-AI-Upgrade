import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**11
if kind == "tiny":
    w = arr(n, 1, 9)
    c = rng.randint(0, sum(w))
elif kind == "equal":
    x = rng.randint(1, 6)
    w = [x] * n
    c = x * rng.randint(0, n)
elif kind == "nolimit":
    w = arr(n, 1, 20)
    c = sum(w)
elif kind == "ends":
    w = arr(n, 1, 5)
    w[0], w[-1] = rng.randint(30, 40), rng.randint(30, 40)
    c = rng.randint(50, 90)
elif kind == "middle":
    w = arr(n, 1, 5)
    h = n // 2
    w[h - 1], w[h] = rng.randint(30, 40), rng.randint(30, 40)
    c = rng.randint(50, 90)
elif kind == "big":
    w = arr(n, top // 2, top)
    c = sum(w) // 4 + rng.randint(0, top)
elif kind == "all":
    w = arr(n, top - 100, top)
    c = 3 * 10**12
else:
    w = arr(n, 1, top)
    c = rng.randint(0, sum(w) // 2)
print(n, c)
print(*w)
