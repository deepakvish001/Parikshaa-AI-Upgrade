import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, which, kind = A[1], A[2], A[3], A[4]
total = n * (n + 1) // 2
k = {"first": 1, "last": total, "mid": (total + 1) // 2, "near": max(1, total - n)}.get(which) or rng.randint(1, total)
print(n, k)
if kind == "even":
    d = rng.randint(1, top)
    rows = [(d, rng.randint(1, top)) for _ in range(n)]
elif kind == "same":
    g = rng.randint(1, 3)
    rows = []
    for _ in range(n):
        m = rng.randint(1, max(1, top // 3))
        rows.append((m * 3, m * g))
elif kind == "ends":
    rows = [(rng.choice([1, top]), rng.choice([1, top])) for _ in range(n)]
elif kind == "close":
    rows = [(v, v - rng.randint(0, 1)) for v in (rng.randint(top - 3, top) for _ in range(n))]
elif kind == "ramp":
    rows = [(rng.randint(1, top), 1 + i * (top - 1) // max(1, n - 1)) for i in range(n)]
else:
    rows = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(n)]
for d, t in rows:
    print(d, t)
