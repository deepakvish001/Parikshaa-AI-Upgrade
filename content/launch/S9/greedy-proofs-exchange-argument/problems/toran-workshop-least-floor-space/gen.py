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
BIG = 10**9
if kind == "small":
    s = arr(n, 1, 9)
    up = parents(n, "random")
elif kind == "star":
    s = arr(n, 1, 20)
    up = [1] * (n - 1)
elif kind == "path":
    s = arr(n, 1, BIG)
    up = list(range(1, n))
elif kind == "binary":
    s = arr(n, 1, 30)
    up = parents(n, "binary")
elif kind == "brooms":
    up = []
    s = [rng.randint(1, 9)]
    for i in range(2, n + 1):
        if i % 3 == 2:
            up.append(1)
            s.append(rng.randint(1, 9))
        elif i % 3 == 0:
            up.append(i - 1)
            s.append(rng.randint(10, 60))
        else:
            up.append(i - 2)
            s.append(rng.randint(1, 60))
elif kind == "equal":
    s = [BIG] * n
    up = [1] * (n - 1)
elif kind == "huge":
    s = [BIG - rng.randint(0, 5) for _ in range(n)]
    up = parents(n, "random")
else:
    s = arr(n, 1, BIG)
    up = parents(n, kind if kind in ("random", "deep") else "random")
print(n)
print(*s)
if n > 1:
    print(*up)
