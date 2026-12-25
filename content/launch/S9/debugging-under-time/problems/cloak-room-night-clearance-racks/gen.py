import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
rows = []
weights = {"mixed": [4, 2, 1, 3, 2], "clears": [3, 2, 4, 3, 2], "groups": [1, 5, 1, 1, 3], "singles": [6, 0, 1, 3, 2]}
if kind in weights:
    for _ in range(q):
        t = rng.choices([1, 2, 3, 4, 5], weights=weights[kind])[0]
        rows.append(t)
elif kind == "heavy":
    half = q // 2
    rows = [2] * half + [5 if i % 2 == 0 else 4 for i in range(q - half)]
elif kind == "sweep":
    rows = [rng.choice([2, 3]) for _ in range(q - 1)] + [5]
elif kind == "stale":
    for i in range(q):
        rows.append(rng.choice([1, 3, 4]))
if all(t < 4 for t in rows):
    rows[-1] = 5
print(m, len(rows))
for t in rows:
    if t in (1, 4):
        r = rng.choice([1, m, rng.randint(1, m)]) if kind != "stale" else rng.randint(1, min(m, 3))
        print(t, r)
    else:
        print(t)
