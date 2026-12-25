import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
P, V = 10**6, 1000
L = 0
if kind == "small":
    L = rng.randint(0, 6)
    rows = [(rng.randint(0, 12), rng.randint(-3, 3)) for _ in range(n)]
elif kind == "meet":
    T, C = rng.randint(1, 9), 100
    rows = []
    for _ in range(n):
        v = rng.randint(-5, 5)
        rows.append((C - v * T + rng.randint(0, 2), v))
    L = rng.randint(0, 3)
elif kind == "same":
    v = rng.randint(-3, 3)
    rows = [(rng.randint(0, 10), v) for _ in range(n)]
    L = rng.randint(0, 10)
elif kind == "late":
    rows = [(0, 1), (P, 0)] + [(rng.randint(0, P), rng.choice([0, 1])) for _ in range(n - 2)]
    L = rng.randint(0, 3)
elif kind == "converge":
    T = rng.randint(100, 900)
    rows = []
    for _ in range(n):
        v = rng.randint(-V, V)
        rows.append((P // 2 - v * T // 2 if 0 <= P // 2 - v * T // 2 <= P else P // 2, v))
    L = P // 3
elif kind == "squeeze":
    rows = []
    for _ in range(n):
        x = rng.randint(0, P)
        rows.append((x, -((x - P // 2) // 1000) + rng.randint(-2, 2)))
    rows = [(x, max(-V, min(V, v))) for x, v in rows]
    L = A[3]
else:
    rows = [(rng.randint(0, P), rng.randint(-V, V)) for _ in range(n)]
    L = rng.randint(0, P)
print(len(rows), L)
for x, v in rows:
    print(x, v)
