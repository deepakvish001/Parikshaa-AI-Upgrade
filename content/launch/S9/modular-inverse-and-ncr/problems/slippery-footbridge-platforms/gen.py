import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    if kind == "sure":
        b = rng.randint(1, 10**6)
        a = b
    elif kind == "half":
        a, b = 1, 2
    elif kind == "hard":
        a, b = 1, 10**6 - rng.randint(0, 100)
    elif kind == "mixed":
        b = rng.randint(1, 5)
        a = rng.choice([b, rng.randint(1, b)])
    elif kind == "tiny":
        b = rng.randint(1, 4)
        a = rng.randint(1, b)
    else:
        b = rng.randint(2, 10**6)
        a = rng.randint(1, b)
    print(a, b)
for _ in range(q):
    pick = rng.random()
    l, r = sorted([rng.randint(0, n), rng.randint(0, n)])
    if kind in ("hard", "far"):
        l, r = rng.randint(n // 2, n), n
    elif pick < 0.2:
        l = 0
    elif pick < 0.3:
        l = r
    print(l, r)
