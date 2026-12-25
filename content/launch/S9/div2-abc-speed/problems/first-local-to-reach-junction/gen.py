import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind, top = A[1], A[2], A[3]
t = rng.randint(0, top)
rows = []
for i in range(m):
    f = rng.randint(0, top)
    p = rng.randint(1, top)
    r = rng.randint(1, top)
    if kind == "onbeat":
        p = rng.randint(1, max(1, top // 4))
        f = t % p
    elif kind == "future":
        f = min(top, t + rng.randint(0, top))
        p = rng.randint(1, max(1, top // 4))
    elif kind == "tie":
        p = rng.randint(1, 3)
        f = rng.randint(0, 3)
        r = rng.randint(1, 3)
    elif kind == "big":
        t = top
        f, p, r = rng.randint(0, 5), top - rng.randint(0, 5), top - rng.randint(0, 5)
    elif kind == "late":
        t = top
        f, p, r = 0, top - 1, top - rng.randint(0, 3)
    elif kind == "period1":
        t = top
        f, p = 0, 1
    rows.append((f, p, r))
print(m, t)
for row in rows:
    print(*row)
