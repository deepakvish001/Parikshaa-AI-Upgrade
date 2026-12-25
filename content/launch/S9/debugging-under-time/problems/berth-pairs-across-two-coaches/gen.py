import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, kind = A[1], A[2], A[3]
rows = []
if kind == "small":
    rows = [(rng.randint(1, 3), rng.randint(1, 6)) for _ in range(n)]
elif kind == "two":
    rows = [(rng.randint(1, 2), rng.choice([5, 5 + d])) for _ in range(n)]
elif kind == "onecoach":
    rows = [(7, rng.randint(1, 5)) for _ in range(n)]
elif kind == "distinct":
    rows = [(i + 1, rng.randint(1, 5)) for i in range(n)]
elif kind == "far":
    rows = [(rng.randint(1, 4), rng.choice([1, 2, 10**9 - 1, 10**9, 1 + d if d < 10**9 else 10**9])) for _ in range(n)]
elif kind == "wide":
    rows = [(rng.randint(1, 10**9), rng.randint(1, 10**9)) for _ in range(n)]
elif kind == "split":
    rows = [(1 if i % 2 == 0 else 2, 10 if i % 2 == 0 else 10 + d) for i in range(n)]
elif kind == "dense":
    rows = [(rng.randint(1, 100), rng.randint(1, 300)) for _ in range(n)]
rng.shuffle(rows)
print(n, d)
for c, v in rows:
    print(c, v)
