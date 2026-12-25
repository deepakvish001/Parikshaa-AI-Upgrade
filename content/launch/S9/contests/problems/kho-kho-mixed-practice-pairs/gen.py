import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "few":
    rows = [(rng.randint(1, 3), rng.randint(1, 3)) for _ in range(n)]
elif kind == "one_school":
    rows = [(7, rng.randint(1, 1000)) for _ in range(n)]
elif kind == "one_village":
    rows = [(rng.randint(1, 1000), 9) for _ in range(n)]
elif kind == "twins":
    rows = [rng.choice(((1, 1), (2, 2))) for _ in range(n)]
elif kind == "clash":
    rows = [rng.choice(((1, 101), (2, 1), (1, 201), (3, 1), (5, 5))) for _ in range(n)]
elif kind == "distinct":
    rows = [(i % 1000 + 1, (i + i // 1000) % 1000 + 1) for i in range(n)]
else:
    rows = [(rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(n)]
print(n)
for row in rows:
    print(*row)
