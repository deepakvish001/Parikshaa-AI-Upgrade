import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
B = 10**6
rows = []
def pick():
    return rng.randint(1, m)
top = 9 if n <= 20 else B
if kind == "mix":
    rows = [(rng.randint(1, top), pick(), pick()) for _ in range(n)]
elif kind == "ties":
    rows = [(rng.randint(1, 2), pick(), pick()) for _ in range(n)]
elif kind == "single":
    for _ in range(n):
        p = pick()
        q = p if rng.random() < 0.6 else pick()
        rows.append((rng.randint(1, top), p, q))
elif kind == "blocks":
    for _ in range(n):
        p = pick()
        q = min(m, max(1, p + rng.randint(-1, 1)))
        rows.append((rng.randint(1, top), p, q))
elif kind == "twocycles":
    h = max(1, m // 2)
    for _ in range(n):
        lo, hi = (1, h) if rng.random() < 0.5 else (min(m, h + 1), m)
        rows.append((rng.randint(top // 2 + 1, top), rng.randint(lo, hi), rng.randint(lo, hi)))
    for i in range(0, n, 5):
        rows[i] = (rng.randint(1, top // 2), rng.randint(1, h), rng.randint(min(m, h + 1), m))
elif kind == "star":
    rows = [(rng.randint(1, top), 1, pick()) for _ in range(n)]
elif kind == "chain":
    h = max(2, min(m, n // 2))
    for i in range(1, h):
        rows.append((B, i, i + 1))
    rows.append((B, h, h))
    while len(rows) < n:
        rows.append((rng.randint(1, B - 1), rng.randint(1, max(1, h // 100)), rng.randint(1, max(1, h // 100))))
    rows = rows[:n]
    rng.shuffle(rows)
elif kind == "ring":
    for i in range(n):
        rows.append((B, i % m + 1, (i + 1) % m + 1))
elif kind == "path":
    for i in range(n):
        rows.append((B - i, i % m + 1, min(m, i % m + 2)))
elif kind == "clump":
    rows = [(B, 1 + i % 2, 2 - i % 2) for i in range(n)]
else:
    for i in range(n):
        p = i % m + 1
        rows.append((B, p, p))
print(n, m)
for w, p, q in rows:
    print(w, p, q)
