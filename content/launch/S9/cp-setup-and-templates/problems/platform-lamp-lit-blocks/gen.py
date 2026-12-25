import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, q, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = q if kind in ("big", "grow", "odd", "merge") else rng.randint(1, q)
    if kind == "small":
        n = rng.randint(1, 7)
        xs = [rng.randint(1, n) for _ in range(size)]
    elif kind == "grow":
        n = 10**9
        start = rng.randint(1, n - size)
        xs = list(range(start, start + size))
    elif kind == "odd":
        n = 10**9
        xs = [2 * i + 1 for i in range(size)]
        rng.shuffle(xs)
    elif kind == "merge":
        n = size
        odd = list(range(1, size + 1, 2))
        even = list(range(2, size + 1, 2))
        rng.shuffle(odd)
        rng.shuffle(even)
        xs = odd + even
    elif kind == "ends":
        n = 10**9
        pool = [1, 2, 3, n - 2, n - 1, n]
        xs = [rng.choice(pool) for _ in range(size)]
    else:
        n = max(2, size // 2)
        xs = [rng.randint(1, n) for _ in range(size)]
    print(n, len(xs))
    print(*xs)
