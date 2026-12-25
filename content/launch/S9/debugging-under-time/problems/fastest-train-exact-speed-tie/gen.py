import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "small":
    rows = [(rng.randint(1, 8), rng.randint(1, 4)) for _ in range(n)]
elif kind == "equal":
    a, b = rng.randint(1, 5), rng.randint(1, 5)
    for _ in range(n):
        m = rng.randint(1, 10**9 // 5)
        rows.append((a * m, b * m))
elif kind == "close":
    for i in range(n):
        k = 10**9 - 1 - rng.randint(0, max(3, n))
        rows.append((k + 1, k))
elif kind == "big":
    rows = [(rng.randint(10**8, 10**9), rng.randint(10**8, 10**9)) for _ in range(n)]
elif kind == "floor":
    rows = []
    for _ in range(n):
        t = rng.randint(2, 6)
        rows.append((3 * t + rng.randint(0, t - 1), t))
elif kind == "late":
    for _ in range(n - 1):
        m = rng.randint(1, 10**8)
        rows.append((2 * m, m))
    rows.append((10**9, 1))
print(n)
for d, t in rows:
    print(d, t)
