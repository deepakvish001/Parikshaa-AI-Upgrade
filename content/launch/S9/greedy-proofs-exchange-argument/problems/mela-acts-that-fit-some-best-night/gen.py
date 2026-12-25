import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
BIG = 10**9
rows = []
if kind == "small":
    for _ in range(n):
        s = rng.randint(0, 10)
        rows.append((s, s + rng.randint(1, 4)))
elif kind == "dense":
    for _ in range(n):
        s = rng.randint(0, 5)
        rows.append((s, s + rng.randint(1, 3)))
elif kind == "twins":
    for _ in range(n):
        s = rng.randint(0, 3) * 2
        rows.append((s, s + 2))
elif kind == "chain":
    rows = [(i, i + 1) for i in range(n)]
elif kind == "copies":
    rows = [(i // 2 * 5, i // 2 * 5 + 5) for i in range(n)]
elif kind == "nest":
    rows = [(i, BIG - i) for i in range(n)]
elif kind == "long":
    for i in range(n):
        if i % 2 == 0:
            rows.append((i * 10, i * 10 + 10))
        else:
            rows.append((i * 10 - 3, i * 10 + rng.randint(1, 30)))
    rows = [(max(0, a), b) for a, b in rows]
else:
    for _ in range(n):
        s = rng.randint(0, BIG - 2)
        rows.append((s, min(BIG, s + rng.randint(1, rng.choice([1000, 10**5, BIG // 1000])))))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
