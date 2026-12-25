import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
big = 10**9
if kind == "small":
    rows = [(rng.randint(1, n), rng.randint(1, n), rng.randint(1, 9)) for _ in range(m)]
elif kind == "ties":
    rows = [(rng.randint(1, n), rng.randint(1, n), rng.choice([1, 2])) for _ in range(m)]
elif kind == "chain":
    order = rng.sample(range(1, n + 1), n)
    for i in range(min(m, n - 1)):
        rows.append((order[i], order[i + 1], big - i))
    while len(rows) < m:
        a = rng.choice(order[:max(1, n // 10)])
        rows.append((a, a, rng.randint(1, big // 2)))
elif kind == "clumps":
    for i in range(m):
        base = rng.randrange(0, max(1, n - 2), 3) if n > 3 else 0
        pool = list(range(base + 1, min(n, base + 3) + 1))
        rows.append((rng.choice(pool), rng.choice(pool), rng.randint(1, big)))
    for i in range(0, m, 7):
        rows[i] = (rng.randint(1, n), rng.randint(1, n), rng.randint(1, big))
elif kind == "rich":
    rows = [(rng.randint(1, n), rng.randint(1, n), big - rng.randint(0, 5)) for _ in range(m)]
else:
    rows = [(rng.randint(1, n), rng.randint(1, n), rng.randint(1, big)) for _ in range(m)]
rng.shuffle(rows)
print(n, len(rows))
for row in rows:
    print(*row)
