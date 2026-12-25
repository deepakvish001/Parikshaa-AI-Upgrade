import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("small", "one", "full", "same", "gaps"):
    c = {"small": rng.randint(1, n), "one": 1, "full": n, "same": rng.randint(1, n), "gaps": min(n, 2)}[kind]
    d = rng.randint(1, 12)
    t = sorted(arr(n, 0, 3 if kind == "same" else 40 if kind == "gaps" else 20))
else:
    c = n // 2
    d = 10**9
    if kind == "rand":
        c = rng.randint(1, 500)
        d = rng.randint(1, 10**6)
        t = sorted(arr(n, 0, 10**9))
    elif kind == "dense":
        c = rng.randint(2, 100)
        d = rng.randint(1000, 10**5)
        t = sorted(arr(n, 0, 10**6))
    elif kind == "worst":
        c = 1
        t = [0] * n
    elif kind == "half":
        t = sorted(arr(n, 0, 10**9))
    elif kind == "clumps":
        c = 1000
        d = 10**6
        t = sorted(rng.randrange(0, 1000) * 10**6 + rng.randint(0, 3) for _ in range(n))
    elif kind == "zero":
        t = [0] * n
    else:
        c = n
        t = [i * 10000 for i in range(n)]
print(n, c, d)
print(*t)
