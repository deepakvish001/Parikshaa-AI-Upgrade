import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "one":
    n = 1
x = rng.randint(-12, 12)
if kind == "same":
    s = rng.randint(-10, 10)
    p = [s] * n
elif kind == "step":
    d = rng.choice([2, 3, 4, 5])
    base = rng.randint(-d, d)
    p = [base + d * rng.randint(-3, 3) for _ in range(n)]
elif kind == "coprime":
    p = arr(n, -12, 12)
elif kind == "huge":
    d = rng.randint(1000, 100000)
    base = -(10**9) + rng.randint(0, 100)
    p = [base + d * rng.randint(0, (2 * 10**9 - 200) // d) for _ in range(n)]
    p[-1] = base + d * ((2 * 10**9 - 200) // d)
    x = rng.randint(-10**9, 10**9)
elif kind == "far":
    p = [rng.choice([-10**9, 10**9]) for _ in range(n)]
    x = rng.choice([-10**9, 10**9, 10**9 - 1])
else:
    p = arr(n, -10, 10)
if kind in ("huge", "far"):
    g = 0
    for v in p:
        a, b = g, abs(v - p[0])
        while b:
            a, b = b, a % b
        g = a
    g *= 2
    targets = []
    for _ in range(q):
        base = rng.choice([x, 2 * p[0] - x])
        if g:
            low, high = -((10**9 + base) // g), (10**9 - base) // g
            y = base + g * rng.randint(low, high) if low <= high else 0
        else:
            y = base
        if rng.random() < 0.4:
            y += rng.choice([-1, 1, g // 2])
        targets.append(max(-10**9, min(10**9, y)))
else:
    targets = arr(q, -30, 30)
print(n, q, x)
print(*p)
print(*targets)
