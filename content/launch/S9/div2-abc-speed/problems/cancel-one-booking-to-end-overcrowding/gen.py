import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
top = 10**9
if kind == "full":
    rows = [(1, n, top)] * m
    c = top * (m - 1)
elif kind == "exact":
    rows = [(1, n, top)] * m
    c = top * m
elif kind == "two":
    mid = max(2, n // 2)
    rows = [(1, mid, 5)] * (m // 2) + [(mid, n, 5)] * (m - m // 2)
    c = 5 * (m // 2) - 1
    c = max(0, c)
    if n > 3:
        rows[-1] = (1, n, 1)
else:
    hi = A[4]
    for _ in range(m):
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        if kind in ("long", "peak"):
            a, b = rng.randint(1, max(1, n // 4)), rng.randint(n - n // 4, n)
            if a >= b:
                a, b = 1, n
        rows.append((a, b, rng.randint(1, hi)))
    load = [0] * (n + 1)
    for a, b, p in rows:
        load[a] += p
        load[b] -= p
    run, loads = 0, []
    for leg in range(1, n):
        run += load[leg]
        loads.append(run)
    high = max(loads)
    if kind == "calm":
        c = high
    elif kind == "peak":
        c = max(0, high - 1)
    elif kind == "long":
        c = max(0, high - rng.randint(1, hi))
    else:
        c = max(0, high - rng.randint(1, hi + hi // 2))
print(n, len(rows), c)
for row in rows:
    print(*row)
