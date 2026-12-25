import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, B = A[1], A[2], A[3], A[4]
b = [rng.randint(-B, B) for _ in range(n)]
edges = []
if kind == "random":
    while len(edges) < m and n > 1:
        u, v = rng.sample(range(1, n + 1), 2)
        edges.append((u, v))
elif kind in ("trees", "oddloops", "pairs", "balanced", "chain", "star"):
    order = list(range(1, n + 1))
    rng.shuffle(order)
    size = n if kind in ("chain", "star") else m
    size = max(2, size)
    b = [0] * n
    for s in range(0, n, size):
        part = order[s:s + size]
        for i in range(1, len(part)):
            p = 0 if kind == "star" else (i - 1 if kind == "chain" else rng.randrange(i))
            edges.append((part[p], part[i]))
        if kind == "oddloops" and len(part) >= 3:
            edges = [e for e in edges if e[0] not in part] if False else edges
            edges.append((part[0], part[1]))
            third = part[2]
            edges.append((part[0], third))
            edges.append((part[1], third))
        adj = {}
        for x, y in edges[-2 * size - 3:]:
            adj.setdefault(x, []).append(y)
        for x, y in edges[-len(part) - 3:]:
            if x in part and y in part:
                k = rng.randint(-B, B)
                if abs(b[x - 1] + k) <= 10**9 and abs(b[y - 1] + k) <= 10**9:
                    b[x - 1] += k
                    b[y - 1] += k
        if kind != "balanced" and rng.random() < 0.6:
            t = rng.choice(part)
            step = rng.choice([1, 1, 2, -1, -2])
            if abs(b[t - 1] + step) <= 10**9:
                b[t - 1] += step
elif kind == "chainrev":
    edges = [(i, i + 1) for i in range(n - 1, 0, -1)]
    b = [B if i % 2 else B for i in range(n)]
elif kind == "alone":
    edges = []
    b = [rng.choice([0, 0, 1, -2]) for _ in range(n)]
edges = edges[:30000]
print(n, len(edges))
print(*b)
for u, v in edges:
    print(u, v)
