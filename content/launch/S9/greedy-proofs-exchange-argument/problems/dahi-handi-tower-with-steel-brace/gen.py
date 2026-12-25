import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
for i in range(n):
    if kind == "small":
        rows.append((rng.randint(1, 6), rng.randint(0, 12), rng.randint(1, 9)))
    elif kind == "weak":
        rows.append((rng.randint(1, 6), rng.randint(0, 2), rng.randint(1, 9)))
    elif kind == "heavy":
        heavy = rng.random() < 0.4
        rows.append((rng.randint(20, 30), rng.randint(0, 8), rng.randint(30, 60)) if heavy else (rng.randint(1, 5), rng.randint(0, 15), rng.randint(1, 20)))
    elif kind == "equalsum":
        w = rng.randint(1, 9)
        rows.append((w, 10 - w, rng.randint(1, 9)))
    elif kind == "strong":
        rows.append((rng.randint(1, 4), rng.randint(20, 40), rng.randint(1, 9)))
    elif kind == "all":
        rows.append((rng.randint(1, 16), 5000 - rng.randint(0, 3), 10**6 - rng.randint(0, 9)))
    elif kind == "limit":
        rows.append((rng.randint(4000, 5000), 5000, rng.randint(1, 10**6)))
    elif kind == "trap":
        w = rng.randint(1, 100)
        rows.append((w, rng.randint(0, 5000), w * 100 + rng.randint(1, 500)) if i % 2 else (rng.randint(3000, 5000), rng.randint(0, 100), rng.randint(1, 10**6)))
    else:
        rows.append((rng.randint(1, 200), rng.randint(0, 5000), rng.randint(1, 10**6)))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
