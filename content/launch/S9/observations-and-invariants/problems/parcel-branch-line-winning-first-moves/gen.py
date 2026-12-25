import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, kind = A[1], A[2]
print(n)
shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind, "random")
p = parents(n, shape) if n > 1 else []
if n > 1:
    print(*p)
if kind == "tiny":
    a = arr(n, 0, 2)
elif n <= 6:
    a = arr(n, 0, 4)
elif kind == "equal":
    a = [10**9] * n
elif kind == "zero":
    a = [0] * n
else:
    a = arr(n, 0, 10**9) if rng.random() < 0.5 else arr(n, 0, 7)
if n <= 6 and sum(a) > 9:
    a = [x % 3 for x in a]
if n > 1000 and kind in ("path", "binary", "star", "random"):
    depth = [0] * (n + 1)
    mix = 0
    for v in range(2, n + 1):
        depth[v] = depth[p[v - 2]] + 1
        if depth[v] % 2:
            mix ^= a[v - 1]
    last = max(v for v in range(2, n + 1) if depth[v] % 2)
    if (a[last - 1] ^ mix) <= 10**9 and A[0] % 2:
        a[last - 1] ^= mix
print(*a)
