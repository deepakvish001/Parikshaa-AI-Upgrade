import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 4)
    m = max(1, n + rng.choice([-1, 0, 0, 0, 1, 2 if n <= 2 else 0]))
    if n + m > 7:
        m = n - 1
    top = rng.choice([3, 10, 30])
    a = [rng.randint(1, top) for _ in range(n)]
    b = [rng.randint(1, top) for _ in range(m)]
else:
    n = m = 50000
    a = [rng.randint(1, 10**5) for _ in range(n)]
    b = [rng.randint(1, 10**5) for _ in range(m)]
    if kind == "max":
        a = [10**5] * n
        b = [10**5] * m
    elif kind == "trapa":
        a = [1] + [10**5] * (n - 1)
        b = [2] * m
    elif kind == "trapb":
        a = [2] * n
        b = [1] + [10**5] * (m - 1)
    elif kind == "more":
        m = 49999
        a = [10**5] * n
        b = [1] * m
    elif kind == "far":
        m = 49998
        b = b[:m]
if kind == "small" and rng.random() < 0.5:
    a, b = b, a
    n, m = m, n
print(n, len(b))
print(*a)
print(*b)
