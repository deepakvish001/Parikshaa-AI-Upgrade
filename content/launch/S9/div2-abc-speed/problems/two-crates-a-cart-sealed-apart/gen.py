import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("small", "allsealed", "none", "tight", "mostsealed"):
    W = rng.randint(2, 12)
    w = arr(n, 1, W)
    share = {"small": 0.5, "allsealed": 1.0, "none": 0.0, "tight": 0.4, "mostsealed": 0.75}[kind]
    if kind == "tight":
        w = []
        while len(w) < n:
            a = rng.randint(1, W - 1)
            w += [a, W - a]
        w = w[:n]
    sealed = [1 if rng.random() < share else 0 for _ in range(n)]
else:
    W = 10**9
    if kind == "rand":
        w = arr(n, 1, W)
        sealed = arr(n, 0, 1)
    elif kind == "heavy":
        w = arr(n, W // 2 + 1, W)
        sealed = [0] * n
    elif kind == "heavymix":
        w = arr(n, W // 2 + 1, W)
        sealed = arr(n, 0, 1)
    elif kind == "light":
        w = arr(n, 1, W // 2)
        sealed = arr(n, 0, 1)
    elif kind == "sealedlight":
        w = arr(n, 1, W // 2)
        sealed = [1 if rng.random() < 0.7 else 0 for _ in range(n)]
    else:
        w = [W] * n
        sealed = [1] * n
print(n, W)
print(*w)
print(*sealed)
