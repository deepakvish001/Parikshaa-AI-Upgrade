import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
BIG = 10**9
if kind == "small":
    for _ in range(n):
        s = rng.randint(0, 8)
        rows.append((s, s + rng.randint(1, 5)))
elif kind == "hub":
    rows = [(0, 100)]
    while len(rows) < n:
        s = rng.randint(0, 90)
        rows.append((s, s + rng.randint(1, 4)))
elif kind == "twins":
    base = []
    for _ in range(max(1, n // 3)):
        s = rng.randint(0, 6)
        base.append((s, s + rng.randint(1, 4)))
    rows = [rng.choice(base) for _ in range(n)]
elif kind == "chain":
    rows = [(i, i + 1) for i in range(n)]
elif kind == "nest":
    rows = [(i, BIG - i) for i in range(n)]
elif kind == "twopeaks":
    k = (n - 1) // 4
    rows = [(10, BIG - 10)]
    for _ in range(k):
        rows += [(20, 30), (BIG - 40, BIG - 30)]
    while len(rows) < n:
        rows.append((40 + len(rows), 41 + len(rows)))
elif kind == "nohub":
    k = n // 2
    rows = [(0, 100)] * (k // 1) + [(BIG - 100, BIG)] * (n - k)
    rows = [(0, 100)] * k + [(100 + (BIG - 200) * 0, BIG)] * (n - k)
elif kind == "cross":
    for i in range(n):
        rows.append((i, i + n // 2 + 1))
else:
    for _ in range(n):
        s = rng.randint(0, BIG - 2)
        rows.append((s, min(BIG, s + rng.randint(1, rng.choice([1000, BIG // 50, BIG])))))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
