import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "max":
    rows = [(1000, 1000)] * n
elif kind == "ratio":
    rows = []
    for _ in range(n):
        k = rng.randint(1, 100)
        rows.append((2 * k, 3 * k))
elif kind == "hog":
    rows = [(rng.randint(1, 3), rng.randint(5, 9)) for _ in range(n - 1)] + [(1000, 1)]
    rng.shuffle(rows)
elif kind == "bait":
    rows = [(1, rng.randint(1, 3)) for _ in range(n - 1)] + [(1000, 1000)]
    rng.shuffle(rows)
elif kind == "close":
    rows = []
    for _ in range(n):
        r = rng.randint(990, 1000)
        rows.append((r - rng.randint(0, 1), r))
else:
    rows = [(rng.randint(1, A[3]), rng.randint(1, A[3])) for _ in range(n)]
print(n)
for h, r in rows:
    print(h, r)
