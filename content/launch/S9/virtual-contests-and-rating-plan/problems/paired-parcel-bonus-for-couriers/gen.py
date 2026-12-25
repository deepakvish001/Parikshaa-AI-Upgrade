import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m = A[2], A[3]
pairs = []
def two(lo, hi):
    u, v = rng.sample(range(lo, hi + 1), 2)
    return (u, v)
if kind == "random":
    pairs = [two(1, n) for _ in range(m)]
elif kind == "path":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    pairs = [(order[i], order[i + 1]) for i in range(n - 1)][:m]
elif kind == "star":
    pairs = [(1, i) for i in range(2, n + 1)][:m]
elif kind == "multi":
    u, v = two(1, n)
    pairs = [(u, v) if rng.random() < 0.5 else (v, u) for _ in range(m)]
elif kind == "matching":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    pairs = [(order[2 * i], order[2 * i + 1]) for i in range(min(m, n // 2))]
elif kind == "triples":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    for i in range(0, n - 2, 3):
        p, q, r = order[i], order[i + 1], order[i + 2]
        pairs += [(p, q), (q, r), (r, p)]
    pairs = pairs[:m]
else:
    size = max(2, n // 6)
    while len(pairs) < m:
        start = rng.randrange(0, max(1, n - size + 1))
        start = start // size * size
        if start + size > n:
            continue
        pairs.append(two(start + 1, start + size))
rng.shuffle(pairs)
print(n, len(pairs))
for u, v in pairs:
    print(u, v)
