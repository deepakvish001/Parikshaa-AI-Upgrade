import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, q, shape, kind = A[1], A[2], A[3], A[4]
up = parents(n, shape)
label = rng.sample(range(1, n + 1), n)
print(n, q)
for i in range(2, n + 1):
    print(label[up[i - 2] - 1], label[i - 1])
def pick():
    return label[rng.randrange(n)]
for _ in range(q):
    if kind == "any":
        row = (pick(), pick(), pick(), pick())
    elif kind == "swap":
        a, b = pick(), pick()
        row = (a, b, b, a) if rng.random() < 0.6 else (a, b, a, pick())
    elif kind == "long":
        lo, hi = max(1, n // 20), n - n // 20
        a, b = rng.randint(1, lo), rng.randint(hi, n)
        c, d = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < 0.5:
            c, d = rng.randint(hi, n), rng.randint(1, lo)
        row = (label[a - 1], label[b - 1], label[c - 1], label[d - 1])
    else:
        a, b, c = pick(), pick(), pick()
        row = rng.choice([(a, a, b, c), (a, b, c, c), (a, b, c, b), (a, b, a, b), (a, a, a, a)])
    print(*row)
