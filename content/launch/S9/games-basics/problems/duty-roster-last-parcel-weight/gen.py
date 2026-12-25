import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "two":
    w = [rng.choice([3, 4]) for _ in range(n)]
    pool = [2, 3, 4, 5]
elif kind == "same":
    w = [7] * n
    pool = [6, 7, 8]
elif kind == "huge":
    w = [rng.randint(1, 10**9) for _ in range(n)]
    pool = None
elif kind == "high":
    w = [rng.randint(10**9 - 10**5, 10**9) for _ in range(n)]
    pool = None
else:
    w = [rng.randint(1, 12) for _ in range(n)]
    pool = list(range(1, 14))
p = {"allH": 1.0, "allL": 0.0, "fewH": 0.1}.get(kind, rng.random())
roster = "".join("H" if rng.random() < p else "L" for _ in range(n - 1))
if kind == "late":
    half = (n - 1) // 2
    roster = "L" * (n - 1 - half) + "H" * half
if pool is None:
    t = [rng.choice(w) + rng.randint(-1, 1) for _ in range(q)]
    t = [min(10**9, max(1, x)) for x in t]
else:
    t = [rng.choice(pool) for _ in range(q)]
print(n, q)
print(*w)
print(roster)
print(*t)
