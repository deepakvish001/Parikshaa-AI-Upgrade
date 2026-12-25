import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 10**9
if kind == "small":
    rows = [(rng.randint(1, 6), rng.randint(1, 6), rng.randint(1, 8)) for _ in range(n)]
elif kind == "nobody":
    rows = [(rng.randint(5, 9), rng.randint(5, 9), rng.randint(1, 8)) for _ in range(n)]
elif kind == "tied":
    rows = [(rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)) for _ in range(n)]
elif kind == "everyone":
    rows = [(rng.randint(V - 100, V), rng.randint(V - 100, V), rng.randint(V - 100, V)) for _ in range(n)]
elif kind == "hard":
    rows = []
    for _ in range(n):
        w, r = rng.randint(10**8, V // 2), rng.randint(10**8, V // 2)
        rows.append((w, r, w + r + rng.randint(0, 100)))
elif kind == "opposed":
    rows = []
    for _ in range(n):
        w = rng.randint(1, V - 1)
        rows.append((w, V - w, rng.randint(V // 2, V)))
else:
    rows = [(rng.randint(1, V), rng.randint(1, V), rng.randint(1, V)) for _ in range(n)]
tw = sum(g[0] for g in rows)
tr = sum(g[1] for g in rows)
if kind == "nobody":
    W, R = (rng.randint(1, 4), 30) if rng.random() < 0.5 else (30, rng.randint(1, 4))
elif kind == "everyone":
    W, R = tw, tr
else:
    W = max(1, int(tw * rng.uniform(0.3, 0.7)))
    R = max(1, int(tr * rng.uniform(0.3, 0.7)))
print(n, W, R)
for g in rows:
    print(*g)
