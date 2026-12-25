import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = (1 << 30) - 1
y = rng.randrange(0, top + 1)
if kind == "tiny":
    y = rng.randrange(0, 16)
    b = rng.sample(range(16), min(n, 16))
elif kind == "full":
    y = rng.randrange(0, 64)
    b = list(range(n))
    rng.shuffle(b)
elif kind == "low":
    b = rng.sample(range(2 * n), n)
elif kind == "high":
    b = [top - v for v in rng.sample(range(2 * n), n)]
elif kind == "zerokey":
    y = 0
    b = rng.sample(range(1 << 30), n)
elif kind == "allkey":
    y = top
    b = rng.sample(range(1 << 30), n)
elif kind == "cluster":
    base = rng.sample(range(1 << 20), 4)
    b = list({(rng.choice(base) << 10) + rng.randrange(1024) for _ in range(n)})
else:
    b = rng.sample(range(1 << 30), n)
n = len(b)
where = A[3] if len(A) > 3 else "any"
k = 1 if where == "first" else n if where == "last" else rng.randrange(1, n + 1)
print(n, y, k)
print(*b)
