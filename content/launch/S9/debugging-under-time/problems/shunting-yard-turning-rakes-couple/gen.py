import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, q, kind = A[1], A[2], A[3], A[4]
if kind == "one":
    at = [1] * n
elif kind == "alone":
    at = [(i % k) + 1 for i in range(n)]
else:
    at = [rng.randint(1, k) for _ in range(n)]
rows = []
for i in range(q):
    if kind == "turns":
        t = 2 if i % 50 else 3
    elif kind == "empty":
        t = rng.choice([1, 3, 3, 3])
    elif kind == "merge":
        t = rng.choice([1, 1, 2, 3])
    elif kind == "one":
        t = rng.choices([1, 2, 3], weights=[1, 10, 2])[0]
    else:
        t = rng.randint(1, 3)
    a = rng.randint(1, k)
    if kind == "turns" and t == 2:
        a = 1
    if t == 1:
        b = rng.randint(1, k - 1)
        if b >= a:
            b += 1
        rows.append((1, a, b))
    else:
        rows.append((t, a))
if all(r[0] != 3 for r in rows):
    rows[-1] = (3, 1)
print(n, k, len(rows))
print(*at)
for row in rows:
    print(*row)
