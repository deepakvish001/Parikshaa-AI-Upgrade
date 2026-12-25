import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q, h, w = A[1], A[2], A[3], A[4]
ops = []
if kind == "random":
    ops = [(rng.randint(1, h), rng.randint(1, w)) for _ in range(q)]
elif kind == "rects":
    while len(ops) < q:
        r1, r2 = rng.randint(1, h), rng.randint(1, h)
        c1, c2 = rng.randint(1, w), rng.randint(1, w)
        ops += [(r1, c1), (r1, c2), (r2, c2), (r2, c1)]
    ops = ops[:q]
elif kind == "again":
    while len(ops) < q:
        t = (rng.randint(1, h), rng.randint(1, w))
        ops += [t, t]
    ops = ops[:q]
elif kind == "diag":
    n = min(h, w)
    ops = [(i % n + 1, i % n + 1) for i in range(q)]
elif kind == "corners":
    pick = [(1, 1), (1, w), (h, 1), (h, w)]
    ops = [rng.choice(pick) for _ in range(q)]
elif kind == "cycle":
    n = min(h, w)
    for i in range(1, n + 1):
        ops.append((i, i))
        ops.append((i, i % n + 1))
    ops = (ops * (q // len(ops) + 1))[:q]
print(h, w, len(ops))
for r, c in ops:
    print(r, c)
