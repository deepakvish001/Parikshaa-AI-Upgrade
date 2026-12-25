import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, tmax, wmax, kind = A[1], A[2], A[3], A[4]
rows = []
if kind == "random":
    total = n * (tmax + 1) // 2
    for _ in range(n):
        rows.append((rng.randint(1, tmax), rng.randint(0, total), rng.randint(1, wmax)))
elif kind == "late":
    for _ in range(n):
        rows.append((rng.randint(max(1, tmax // 2), tmax), rng.randint(0, tmax), rng.randint(1, wmax)))
elif kind == "dear":
    # dear orders promised late, cheap ones promised early
    total = n * (tmax + 1) // 2
    for _ in range(n):
        d = rng.randint(0, total)
        rows.append((rng.randint(1, tmax), d, max(1, min(wmax, 1 + wmax * d // (total + 1)))))
elif kind == "ontime":
    now = 0
    for _ in range(n):
        t = rng.randint(1, tmax)
        now += t
        rows.append((t, now + rng.randint(0, 2), rng.randint(1, wmax)))
    rng.shuffle(rows)
elif kind == "zero":
    for _ in range(n):
        rows.append((tmax, 0, wmax))
print(n)
for row in rows:
    print(*row)
