import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    k = rng.randint(1, n)
    top, drop = rng.choice([(10, 3), (20, 20), (5, 1), (30, 5)])
    rows = [(rng.randint(0, top), rng.randint(0, drop)) for _ in range(n)]
else:
    n = 3000
    k = A[2]
    if kind == "trap":
        rows = [(10**6 - rng.randint(0, 100), rng.randint(9000, 10**4)) if i % 2 else (rng.randint(3 * 10**5, 4 * 10**5), rng.randint(0, 30)) for i in range(n)]
    elif kind == "sink":
        rows = [(rng.randint(0, 100), rng.randint(9900, 10**4)) for _ in range(n)]
    elif kind == "flat":
        rows = [(rng.randint(0, 10**6), 77) for _ in range(n)]
    elif kind == "rich":
        rows = [(10**6, rng.randint(0, 3)) for _ in range(n)]
    elif kind == "tied":
        rows = [(rng.randint(0, 10**6), rng.choice([0, 500, 10**4])) for _ in range(n)]
    else:
        rows = [(rng.randint(0, 10**6), rng.randint(0, 10**4 if kind == "rand" else 300)) for _ in range(n)]
print(n, k)
for a, b in rows:
    print(a, b)
