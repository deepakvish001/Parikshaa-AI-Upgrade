import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ids = list(range(1, n + 1))
if kind != "sortedring":
    rng.shuffle(ids)
if kind in ("ring", "sortedring", "ringbig"):
    gap = ids.pop()
    sizes = [len(ids)]
    path = []
else:
    cut = {"path": n, "nopath": 1, "pairs": 1, "fixed": 1}.get(kind, rng.randint(1, n))
    path = ids[:cut]
    ids = ids[cut:]
    sizes = []
    left = len(ids)
    while left:
        s = 2 if kind == "pairs" else 1 if kind == "fixed" else rng.randint(1, max(1, min(left, n // 3 + 1)))
        s = min(s, left)
        sizes.append(s)
        left -= s
    gap = None
p = [0] * (n + 1)
i = 0
for s in sizes:
    block = ids[i:i + s]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % s]
    i += s
for a, b in zip(path, path[1:]):
    p[a] = b
empty = path[-1] if path else gap
if path:
    p[empty] = 0
w = [0] * (n + 1)
for x in range(1, n + 1):
    if x != empty:
        if kind in ("big", "ringbig"):
            w[x] = rng.randint(10**9 - 5, 10**9)
        elif A[0] % 3 == 0:
            w[x] = rng.randint(1, 3)
        else:
            w[x] = rng.randint(1, 1000)
if kind in ("pairs", "nopath") and empty is not None and n > 3:
    light = rng.choice([x for x in range(1, n + 1) if x != empty])
    w[light] = 1
print(n)
print(*p[1:])
print(*w[1:])
