import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, size, kind = A[1], A[2], A[3], A[4]
rows = []
if kind == "random":
    for _ in range(n):
        a = rng.randint(1, top)
        rows.append((a, min(top, a + rng.randint(0, size))))
elif kind == "apart":
    step = max(3, top // n)
    for i in range(n):
        a = 1 + i * step
        rows.append((a, a + 1))
elif kind == "bridge":
    # short duties with long ones that start inside an earlier group
    for i in range(n):
        a = rng.randint(1, top)
        long = rng.random() < 0.2
        rows.append((a, min(top, a + (rng.randint(size, 3 * size) if long else rng.randint(0, 1)))))
elif kind == "points":
    for _ in range(n):
        a = rng.randint(1, size + 1)
        rows.append((a, a))
elif kind == "chain":
    step = max(1, top // n)
    for i in range(n):
        a = 1 + i * step
        rows.append((a, min(top, a + step)))
rng.shuffle(rows)
print(len(rows))
for a, b in rows:
    print(a, b)
