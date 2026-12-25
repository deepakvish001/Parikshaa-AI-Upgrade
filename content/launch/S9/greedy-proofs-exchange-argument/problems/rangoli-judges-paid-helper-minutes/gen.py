import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, tmax, cmax, kind = A[1], A[2], A[3], A[4]
rows = []
now, low = 0, 0
if kind in ("random", "tight", "cheaplast", "fail", "dear"):
    for i in range(n):
        t = rng.randint(1, tmax) if kind != "dear" else tmax
        h = rng.randint(0, t - 1) if kind != "dear" else t - 1
        c = rng.randint(1, cmax)
        now += t
        low += t - h
        if kind == "random":
            d = rng.randint(low, now)
        elif kind == "tight":
            d = low + rng.randint(0, max(1, (now - low) // 4))
        elif kind == "cheaplast":
            # early offers are cheap, late deadlines force their use
            c = 1 + (cmax - 1) * i // max(1, n - 1)
            d = now if i < n // 2 else low + (now - low) // 3
        elif kind == "fail":
            d = now if i < n - 1 else max(1, low - 1)
        else:
            c = cmax - rng.randint(0, min(cmax - 1, 3))
            d = low
        rows.append((t, min(10**9, max(1, d)), c, h))
elif kind == "free":
    for _ in range(n):
        t = rng.randint(1, tmax)
        now += t
        rows.append((t, min(10**9, now + rng.randint(0, 2)), rng.randint(1, cmax), rng.randint(0, t - 1)))
rng.shuffle(rows)
print(n)
for row in rows:
    print(*row)
