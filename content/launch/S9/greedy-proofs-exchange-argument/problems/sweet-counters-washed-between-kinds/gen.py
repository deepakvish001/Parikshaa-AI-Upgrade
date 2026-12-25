import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
c = rng.randint(0, 6)
rows = []
if kind == "small" or kind == "nowash" or kind == "onekind":
    top = max(8, n)
    if kind == "nowash":
        c = 0
    for _ in range(n):
        s = rng.randint(0, top)
        g = 1 if kind == "onekind" else rng.randint(1, min(n, 3))
        rows.append((s, s + rng.randint(1, 6), g))
elif kind == "touch":
    c = rng.choice([1, 2, 3])
    for _ in range(n):
        s = rng.randint(0, 6) * c
        rows.append((s, s + c, rng.randint(1, min(n, 2))))
elif kind == "gadget":
    c = 5
    t = 0
    while len(rows) + 4 <= n:
        rows += [(t, t + 10, 1), (t + 2, t + 12, 1), (t + 13, t + 30, 1), (t + 15, t + 30, min(n, 2))]
        t += rng.choice([40, 41, 45]) if n < 100 else 40
    while len(rows) < n:
        rows.append((t, t + 1, 1))
        t += 20
elif kind == "layers":
    c = 1000
    k = n // 4
    for i in range(k):
        rows.append((i, 200000 + 2 * i, 1))
    for i in range(k):
        rows.append((300000 + i * 2, 900000, 1))
    for i in range(n - 2 * k):
        rows.append((300000 + 2 * k + i, 900000, 2))
    c = 100000 + k
elif kind == "overlap":
    c = 10**9
    for i in range(n):
        rows.append((i, 10**9 - i, rng.randint(1, n)))
elif kind == "chain":
    c = 0 if n < 3 else 3
    for i in range(n):
        rows.append((i * 5, i * 5 + 3, i % 2 + 1 if n > 1 else 1))
elif kind == "huge":
    c = 10**9
    for _ in range(n):
        s = rng.choice([0, 1, 10**9 - 2]) if rng.random() < 0.5 else rng.randint(0, 10**9 - 1)
        rows.append((s, rng.randint(s + 1, 10**9), rng.randint(1, n)))
else:
    top = 10**6
    c = rng.randint(0, 20000)
    for _ in range(n):
        s = rng.randint(0, top)
        rows.append((s, s + rng.randint(1, 30000), rng.randint(1, min(n, rng.choice([2, 10, n])))))
rng.shuffle(rows)
print(n, c)
for r in rows:
    print(*r)
