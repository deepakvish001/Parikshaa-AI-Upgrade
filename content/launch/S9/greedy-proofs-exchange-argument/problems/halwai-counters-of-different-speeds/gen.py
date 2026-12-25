import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, kind = A[1], A[2], A[3]
if kind == "random":
    v, t = arr(m, 1, 100), arr(n, 1, 10000)
elif kind == "small":
    v, t = arr(m, 1, 5), arr(n, 1, 9)
elif kind == "equal":
    v, t = [rng.randint(1, 100)] * m, [rng.randint(1, 10000)] * n
elif kind == "gap":
    v, t = [1] + [rng.randint(20, 100) for _ in range(m - 1)], arr(n, 1, 10000)
elif kind == "close":
    v, t = [rng.choice([2, 3]) for _ in range(m)], arr(n, 1, 6)
elif kind == "max":
    v, t = [100] * m, [10000 - rng.randint(0, 3) for _ in range(n)]
else:
    v, t = arr(m, 90, 100), arr(n, 1, 10000)
    v[rng.randrange(m)] = 1
rng.shuffle(v)
print(m, n)
print(*v)
print(*t)
