import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    n = rng.randint(1, 8)
elif kind.startswith("small"):
    n = rng.randint(9, 70)
else:
    n = 10**5 - rng.randint(0, 3)
if kind.endswith("none"):
    wet = []
elif kind.endswith("all"):
    wet = range(1, n + 1)
elif kind.endswith("one"):
    wet = [rng.randint(1, n)]
elif kind.endswith("few"):
    wet = rng.sample(range(1, n + 1), min(n, rng.randint(2, 12)))
elif kind.endswith("half"):
    wet = rng.sample(range(1, n + 1), n // 2)
elif kind.endswith("alternate"):
    wet = range(2, n + 1, 2)
elif kind.endswith("block"):
    size = rng.randint(1, max(1, n // 2))
    start = rng.randint(1, n - size + 1)
    wet = range(start, start + size)
elif kind.endswith("spread"):
    d = min(n, rng.choice([16, 100, 1000]))
    wet = [1 + i * (n // d) for i in range(d)]
else:
    wet = rng.sample(range(1, n + 1), rng.randint(0, n))
wet = sorted(wet)
print(n, len(wet))
if wet:
    print(*wet)
