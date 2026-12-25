import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
for i in range(n):
    if kind == "tiny":
        b = rng.randint(0, 4)
        c = rng.randint(0, b)
        m = rng.randint(0, 5)
    elif kind == "close":
        b = rng.randint(7, 9)
        c = rng.randint(5, b)
        m = rng.randint(4, 10)
    elif kind == "same":
        b, c, m = 6, 4, rng.choice([3, 4, 5, 6, 7])
    elif kind == "none":
        b, c, m = 0, 0, rng.randint(0, 2)
    else:
        b = rng.randint(0, 1000)
        c = rng.randint(0, b)
        m = rng.randint(0, 1000)
    rows.append((b, c, m))
if kind == "latelead":
    rows = [(900, rng.randint(0, 900), 900) for _ in range(n - 1)] + [(900, 900, 0)]
if kind == "second":
    rows = [(1000, 500, 0)] + [(1000, rng.randint(0, 499), rng.randint(498, 502)) for _ in range(n - 1)]
if kind == "all":
    rows = [(rng.randint(0, 999), 0, 1000) for _ in range(n)]
print(n)
for row in rows:
    print(*row)
