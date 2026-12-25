import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**9
if kind == "bigloss":
    rows = [(top, 0)] * n
elif kind == "gain":
    rows = []
    for i in range(n):
        g = rng.randint(0, top // 2)
        rows.append((g, g + rng.randint(0, top // 2)))
elif kind == "loss":
    rows = []
    for i in range(n):
        g = rng.randint(1, A[3])
        rows.append((g, rng.randint(0, g - 1)))
elif kind == "even":
    rows = []
    for i in range(n):
        g = rng.randint(0, A[3])
        rows.append((g, g))
elif kind == "trap":
    rows = [(top - i % 7, top - 8 - i % 7) for i in range(n // 2)] + [(i % 9 + 10, i % 9) for i in range(n - n // 2)]
    rng.shuffle(rows)
else:
    rows = [(rng.randint(0, A[3]), rng.randint(0, A[3])) for _ in range(n)]
print(n)
for g, t in rows:
    print(g, t)
