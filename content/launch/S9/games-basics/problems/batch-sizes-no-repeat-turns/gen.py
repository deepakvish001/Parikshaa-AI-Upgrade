import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, top, kind = A[1], A[2], A[3], A[4]
if kind == "small":
    sizes = rng.sample(range(1, 9), min(m, 8))
elif kind == "one":
    sizes = [rng.randint(1, 4)]
elif kind == "odd":
    sizes = [2 * i + 1 for i in range(m)]
elif kind == "low":
    sizes = list(range(1, m + 1))
elif kind == "big":
    sizes = rng.sample(range(1, top + 1), min(m, top))
elif kind == "gap":
    sizes = [1] + rng.sample(range(top // 2, top + 1), m - 1)
else:
    sizes = rng.sample(range(1, 200), m)
rng.shuffle(sizes)
print(len(sizes), q)
print(*sizes)
for i in range(q):
    n = rng.randint(1, top) if i % 2 or q < 3 else rng.randint(max(1, top - 50), top)
    last = rng.choice(sizes + [0]) if rng.random() < 0.85 else rng.randint(0, top)
    print(n, last)
