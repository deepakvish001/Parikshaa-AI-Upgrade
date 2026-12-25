import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def row(kind):
    if kind == "tiny":
        a, b = rng.randint(1, 30), rng.randint(1, 30)
        return a, b, rng.randint(1, 120)
    if kind == "exact":
        g = rng.randint(1, 1000)
        x, y = rng.randint(1, 31), rng.randint(1, 31)
        return g * x * x, g * y * y, g * (x + y) ** 2 + rng.choice([-1, 0, 0, 1])
    if kind == "near":
        n = rng.randint(10**8, 10**9 - 5)
        d = rng.randint(0, 2)
        a, b = n - d, n + d
        return a, b, min(4 * 10**9, 4 * n + rng.choice([-1, 0]))
    if kind == "close":
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        c = int((a ** 0.5 + b ** 0.5) ** 2)
        return a, b, max(1, min(4 * 10**9, c + rng.randint(-1, 1)))
    if kind == "far":
        return rng.randint(1, 10), rng.randint(1, 10), rng.randint(3 * 10**9, 4 * 10**9)
    if kind == "short":
        return rng.randint(10**8, 10**9), rng.randint(10**8, 10**9), rng.randint(1, 1000)
    return rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(1, 4 * 10**9)


if kind == "small":
    q = rng.randint(1, 40)
    rows = [row(rng.choice(["tiny", "exact", "near", "close", "far", "short", "rand"])) for _ in range(q)]
else:
    q = 20000
    rows = [row(rng.choice(["exact", "near", "close"]) if kind == "mix" else kind) for _ in range(q)]
print(q)
for a, b, c in rows:
    print(a, b, max(1, c))
