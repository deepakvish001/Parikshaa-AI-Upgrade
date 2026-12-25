import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, k, span, kind = A[1], A[2], A[3], A[4], A[5]
rows = []
if kind == "random":
    for _ in range(n):
        a = rng.randint(0, L)
        rows.append((a, min(10**9, a + rng.randint(0, span))))
    rows[0] = (0, min(L, rng.randint(0, span)))
elif kind == "chain":
    # a chain with exact knots, plus noise that is almost good enough
    a, size = 0, max(k + 1, span)
    while len(rows) < n and a < L:
        b = min(L, a + size)
        rows.append((a, b))
        a = max(a + 1, b - k)
    while len(rows) < n:
        x = rng.randint(0, L)
        rows.append((x, min(L, x + rng.randint(0, max(0, k - 1) if k else size))))
elif kind == "broken":
    a, size = 0, max(k + 1, span)
    while len(rows) < n and a < L:
        b = min(L, a + size)
        rows.append((a, b))
        a = max(a + 1, b - k)
    if len(rows) > 1:
        i = rng.randint(1, len(rows) - 1)
        rows[i] = (min(rows[i][1], rows[i][0] + 1), rows[i][1])
    while len(rows) < n:
        x = rng.randint(0, L)
        rows.append((x, x))
elif kind == "short":
    # tiny pieces at the start reach a bit further than the good ones
    for i in range(n):
        if i % 2 == 0:
            a = rng.randint(0, L)
            rows.append((a, min(10**9, a + rng.randint(k, k + span))))
        else:
            a = rng.randint(0, max(0, k - 1))
            rows.append((0 if i % 4 == 1 else a, a + max(0, k - 1)))
    rows[0] = (0, min(10**9, k + span))
rng.shuffle(rows)
print(len(rows), L, k)
for a, b in rows:
    print(a, b)
