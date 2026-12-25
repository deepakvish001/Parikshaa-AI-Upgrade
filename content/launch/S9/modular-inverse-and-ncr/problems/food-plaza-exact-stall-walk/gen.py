import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if kind == "tiny":
    W = rng.randint(3, n)
    H = rng.randint(3, n)
    a, c = sorted([rng.randint(1, W - 1), rng.randint(1, W - 1)])
    b, d = sorted([rng.randint(1, H - 1), rng.randint(1, H - 1)])
    t = rng.choice([0, 1, rng.randint(0, c - a + d - b + 2), c - a + d - b + 1])
else:
    W = H = n
    if kind == "random":
        a, c = sorted([rng.randint(1, W - 1), rng.randint(1, W - 1)])
        b, d = sorted([rng.randint(1, H - 1), rng.randint(1, H - 1)])
        t = rng.randint(1, max(1, min(c - a, d - b)))
    elif kind == "huge":
        a, b, c, d = 1, 1, W - 1, H - 1
        t = rng.choice([1, n // 2, n, 2 * n - 4])
    elif kind == "zero":
        a, b, c, d = n // 4, n // 4, 3 * n // 4, 3 * n // 4
        t = 0
    elif kind == "longest":
        a, b, c, d = n // 3, n // 3, 2 * n // 3, 2 * n // 3
        t = c - a + d - b + 1
    elif kind == "toolong":
        a, b, c, d = n // 3, n // 3, 2 * n // 3, 2 * n // 3
        t = c - a + d - b + 2
    elif kind == "thin":
        a, b, c, d = 1, n // 2, W - 1, n // 2
        t = n // 2
    else:
        a, b, c, d = 1, 1, W - 1, H - 1
        t = 0
print(W, H)
print(a, b, c, d)
print(t)
