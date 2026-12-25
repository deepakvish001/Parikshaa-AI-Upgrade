import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
pairs = set()
def add(u, v):
    if u != v and len(pairs) < 60000:
        pairs.add((min(u, v), max(u, v)))
if kind == "random":
    for _ in range(min(60000, 2 * n)):
        add(rng.randrange(1, n + 1), rng.randrange(1, n + 1))
elif kind == "dense":
    size = n if n <= 40 else 345
    for u in range(1, size + 1):
        for v in range(u + 1, size + 1):
            if n <= 10 or rng.random() < 0.9:
                add(u, v)
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "cycle":
    for i in range(1, n):
        add(i, i + 1)
    if n > 2:
        add(n, 1)
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
elif kind == "bipartite":
    half = max(1, n // 2)
    for _ in range(min(60000, 3 * n)):
        add(rng.randrange(1, half + 1), rng.randrange(half, n + 1))
elif kind == "cliques":
    step = k + 1
    for start in range(1, n + 1, step):
        for u in range(start, min(n + 1, start + step)):
            for v in range(u + 1, min(n + 1, start + step)):
                add(u, v)
pairs = sorted(pairs)
if kind not in ("path", "cycle"):
    rng.shuffle(pairs)
print(n, len(pairs), k)
for u, v in pairs:
    print(u, v)
