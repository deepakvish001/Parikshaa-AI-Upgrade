import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, top = A[1], A[2]
n = rng.randint(1, min(top, 8) if top < 1000 else top)
L = rng.randint(1, top)
g = rng.randint(1, top)
s = rng.randint(0, top)
block = L + g
end = s + (n - 1) * block + L
limit = 10**15
x = rng.randint(0, min(limit, end + block))
i = rng.randint(0, n - 1)
if kind == "before":
    x = rng.randint(0, s)
elif kind == "after":
    x = min(limit, end + rng.randint(0, block))
elif kind == "tie":
    g = 2 * rng.randint(1, max(1, top // 2))
    block = L + g
    x = min(limit, s + i * block + L + g // 2)
elif kind == "gap":
    x = min(limit, s + i * block + L + rng.randint(0, g))
elif kind == "edgecoach":
    x = min(limit, s + i * block + rng.choice([0, L, L + 1, block - 1]))
elif kind == "far":
    n = rng.randint(1, 1000)
    x = limit - rng.randint(0, 10)
elif kind == "bigtie":
    n, L, g, s = 10**6, 10**9 - 1, 10**9, 10**9
    block = L + g
    x = s + rng.randint(400000, 499000) * block + L + g // 2
print(n, L, g, s, x)
