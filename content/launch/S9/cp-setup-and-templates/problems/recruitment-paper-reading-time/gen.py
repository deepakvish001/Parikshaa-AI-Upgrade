import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind in ("big", "cheap", "stop") else rng.randint(1, n)
    if kind == "small":
        T = rng.randint(1, 25)
        r = rng.randint(0, 4)
        rows = [(rng.randint(1, 10), rng.randint(1, 9)) for _ in range(size)]
    elif kind == "stop":
        T = rng.randint(2 * size, 3 * size) if size < 100 else 2000
        r = max(1, T // (size + 1))
        rows = [(rng.randint(1, 4), rng.randint(1, 30)) for _ in range(size)]
    elif kind == "noread":
        T = rng.randint(5, 30)
        r = 0
        rows = [(rng.randint(1, 9), rng.randint(1, 9)) for _ in range(size)]
    elif kind == "cheap":
        T = 2000
        r = rng.choice([0, 1])
        rows = [(rng.randint(1, 30), rng.randint(10**5, 10**6)) for _ in range(size)]
    else:
        T = rng.randint(1500, 2000)
        r = rng.randint(0, 2)
        rows = [(rng.randint(1, 600), rng.randint(1, 10**6)) for _ in range(size)]
    print(size, T, r)
    for a, p in rows:
        print(a, p)
