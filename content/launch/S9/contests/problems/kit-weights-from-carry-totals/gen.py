import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(2, 6)
    c = rng.choice([0, 1, 3, 7])
    a = [rng.randint(1, 6) for _ in range(n)]
    b = [sum(a) - x + c for x in a]
    r = rng.random()
    if r < 0.3:
        i = rng.randrange(n)
        b[i] = max(0, b[i] + rng.choice([-2, -1, 1, 2]))
    elif r < 0.45:
        a[0] = 0
        b = [sum(a) - x + c for x in a]
    elif r < 0.55:
        b = [rng.randint(0, 12) for _ in range(n)]
elif kind == "heavy":
    n, c, b = 2, 10**6, [10**9, 10**9]
else:
    n = 100000
    c = 10**6
    a = [rng.randint(1, 9000) for _ in range(n)]
    if kind == "big":
        a = [9990] * n
    total = sum(a)
    b = [total - x + c for x in a]
    if kind == "off":
        b[rng.randrange(n)] += 1
    if kind == "zero":
        a[n - 1] = 0
        total = sum(a)
        b = [total - x + c for x in a]
    if kind == "low":
        b[n - 1] = 0
print(n, c)
print(*b)
