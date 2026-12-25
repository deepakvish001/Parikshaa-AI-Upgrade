import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, kind = A[1], A[2], A[3], A[4]
letters = "abcdeABCDE"
pool = rng.sample(range(1, top + 1), min(top, n + n // 2 + 3))
members = pool[:n]
others = pool[n:]
print(n, m)
for who in members:
    print(who, "".join(rng.choice(letters) for _ in range(rng.randint(1, 5))))
for _ in range(m):
    if kind == "members" and members:
        who = rng.choice(members)
    elif kind == "guests":
        who = rng.choice(others)
    elif kind == "one":
        who = pool[0]
    else:
        who = rng.choice(pool)
    if kind == "ties":
        kg = 5
    elif kind == "heavy":
        kg = 1000
    else:
        kg = rng.randint(1, 4 if m < 100 else 1000)
    print(who, kg)
