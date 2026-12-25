import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
h = n // 2
ids = list(range(1, n + 1))
rng.shuffle(ids)
pairs = set()
v = arr(n, 1, 4)
def add(a, b):
    if a != b:
        pairs.add((min(a, b), max(a, b)))
if kind in ("sparse", "bigsparse"):
    for _ in range(n // 2):
        add(rng.randint(1, n), rng.randint(1, n))
elif kind in ("dense", "bigdense"):
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if rng.random() < 0.6:
                add(i, j)
elif kind == "none":
    pass
elif kind == "all":
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            add(i, j)
    v = [rng.randint(1, 2) for _ in range(n)]
elif kind == "matching":
    v = [7] * n
    for i in range(0, n - 1, 2):
        add(ids[i], ids[i + 1])
elif kind == "cross":
    v = [5] * n
    for i in range(1, h + 1):
        add(i, i + h)
elif kind == "triangles":
    v = [10**9] * n
    for i in range(0, n - 2, 3):
        add(ids[i], ids[i + 1])
        add(ids[i + 1], ids[i + 2])
        add(ids[i], ids[i + 2])
elif kind == "path":
    for i in range(1, n):
        add(ids[i - 1], ids[i])
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
    v[0] = n
else:
    for _ in range(2 * n):
        add(rng.randint(1, n), rng.randint(1, n))
if kind.startswith("big"):
    v = arr(n, 10**9 - 100, 10**9)
pairs = sorted(pairs)
rng.shuffle(pairs)
print(n, len(pairs))
print(*v)
for a, b in pairs:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
