import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, lim = A[1], A[2], A[3]
print(t)
for _ in range(t):
    a, b = rng.randint(1, lim), rng.randint(1, lim)
    W, H = rng.randint(0, 2 * lim), rng.randint(0, 2 * lim)
    if kind == "odd":
        g = rng.randint(1, 3)
        a = g * rng.choice([1, 3, 5])
        b = g * rng.choice([1, 3])
        W, H = rng.randint(0, lim * 2), rng.randint(0, lim * 2)
    elif kind == "equal":
        b = a
    elif kind == "mixed":
        g = rng.randint(2, 3)
        a, b = g * rng.randint(1, 3), g * rng.randint(1, 3)
    elif kind == "big":
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        W, H = rng.randint(10**8, 10**9), rng.randint(10**8, 10**9)
    elif kind == "ones":
        a, b = 1, 1
        W, H = 10**9 - rng.randint(0, 3), 10**9 - rng.randint(0, 3)
    elif kind == "full":
        a, b = 1, 2
        W, H = 10**9, 10**9 - rng.randint(0, 2)
    elif kind == "smallg":
        g = rng.randint(1, 7)
        a, b = g * (2 * rng.randint(0, 1000) + 1), g * (2 * rng.randint(0, 1000) + 1)
        W, H = 10**9, rng.randint(0, 10**9)
    elif kind == "giant":
        a, b = 10**9, rng.choice([10**9, 5 * 10**8, 2])
        W, H = 10**9, 10**9
    print(a, b, W, H)
