import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
rich = [v for v in [6, 30, 60, 210, 420, 2310, 4620, 30030, 60060, 90090, 39270, 43890] if v <= top] or [top]
if kind == "random":
    a = arr(n, 1, top)
    xs = arr(q, 1, top)
elif kind == "rich":
    a = [rng.choice(rich) for _ in range(n)]
    xs = [rng.choice(rich) for _ in range(q)]
elif kind == "mixed":
    a = [rng.choice(rich + [2, 3, 5, 7, 11, 13, 1, 4, 9]) for _ in range(n)]
    a = [min(v, top) for v in a]
    xs = [rng.choice(rich) for _ in range(q)]
elif kind == "powers":
    pool = [v for v in [1, 2, 4, 8, 16, 3, 9, 27, 12, 18, 36, 72, 25, 100] if v <= top]
    a = [rng.choice(pool) for _ in range(n)]
    xs = [rng.choice(pool) for _ in range(q)]
elif kind == "deep":
    v = 30030 if top >= 30030 else 30
    a = [v] * n
    for i in range(0, n, 5):
        a[i] = rng.choice([2, 13, 11, 1, v // 2 if v % 4 else v])
    xs = [v] * q
else:
    a = arr(n, 1, top)
    xs = [1 if i % 2 else rng.choice(a) for i in range(q)]
print(n, q)
print(*a)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if i % 4 == 0:
        l, r = rng.randint(1, max(1, n // 20)), n - rng.randint(0, n // 20)
        l = min(l, r)
    if i % 11 == 1:
        r = l
    print(l, r, xs[i])
