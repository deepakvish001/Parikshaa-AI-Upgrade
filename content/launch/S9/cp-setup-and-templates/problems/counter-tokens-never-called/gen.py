import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = m if kind in ("big", "chain", "full") else rng.randint(1, m)
    if kind == "small":
        n = rng.randint(1, 8)
        calls = [rng.randint(0, n + 2) for _ in range(size)]
    elif kind == "full":
        n = rng.choice([size, max(1, size - 1)])
        calls = list(range(1, n + 1))[:size]
        calls += [rng.choice(calls) for _ in range(size - len(calls))]
        rng.shuffle(calls)
    elif kind == "gap":
        n = size + rng.randint(0, 2)
        calls = list(range(1, size + 1))
        calls[rng.randrange(size)] = rng.choice([0, 1, n + 1])
        rng.shuffle(calls)
    elif kind == "chain":
        n = 10**9
        calls = list(range(1, size + 1))
        rng.shuffle(calls)
    else:
        n = 10**9 - rng.randint(0, 3)
        calls = [rng.choice([0, n, n + 1, 2 * 10**9, rng.randint(1, 5), rng.randint(1, n)]) for _ in range(size)]
    print(n, size)
    print(*calls)
