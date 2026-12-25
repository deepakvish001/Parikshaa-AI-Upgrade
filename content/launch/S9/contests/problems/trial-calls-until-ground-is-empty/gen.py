import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    pts = [(rng.randint(1, 10**6), rng.randint(1, 10**6)) for _ in range(n)]
elif kind == "tiny":
    pts = [(rng.randint(1, 3), rng.randint(1, 3)) for _ in range(n)]
elif kind == "same":
    pts = [(10**6, 10**6)] * n
elif kind == "chain":
    pts = [(i + 1, i + 1) for i in range(n)]
    rng.shuffle(pts)
elif kind == "front":
    pts = [(i + 1, n - i) for i in range(n)]
    rng.shuffle(pts)
elif kind == "one-sprint":
    pts = [(5, rng.randint(1, max(2, n // 2))) for _ in range(n)]
elif kind == "one-jump":
    pts = [(rng.randint(1, max(2, n // 2)), 10**6) for _ in range(n)]
elif kind == "twins":
    base = [(rng.randint(1, 30), rng.randint(1, 30)) for _ in range(max(1, n // 3))]
    pts = [rng.choice(base) for _ in range(n)]
else:
    pts = [(rng.randint(999990, 10**6), rng.randint(1, 10)) for _ in range(n)]
print(n)
for p, q in pts:
    print(p, q)
