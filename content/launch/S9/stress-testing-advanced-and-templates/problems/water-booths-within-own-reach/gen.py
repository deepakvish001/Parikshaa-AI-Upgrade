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


n, shape, mode = A[1], A[2], A[3]
up = parents(n, shape)
label = rng.sample(range(1, n + 1), n)
if rng.random() < 0.5:
    label = list(range(1, n + 1))
e = 0
if mode == "small":
    d = [rng.randint(0, 4) for _ in range(n)]
    e = rng.choice([0, 0, 1, 2])
elif mode == "loose":
    d = [rng.randint(1, 6) for _ in range(n)]
    e = rng.choice([0, 1])
    for i in rng.sample(range(n), max(0, n - 2)):
        d[i] = n
elif mode == "built":
    d = [rng.randint(0, 3) for _ in range(n)]
    e = max(1, n // rng.choice([2, 3, 5]))
elif mode == "zero":
    d = [0] * n
    e = rng.randint(0, n)
elif mode == "one":
    d = [1] * n
elif mode == "wide":
    k = max(1, n // rng.choice([10, 100, 1000]))
    d = [k] * n
elif mode == "mixed":
    d = [rng.choice([rng.randint(1, 30), n]) for _ in range(n)]
    e = n // 200
else:
    d = [n] * n
    d[rng.randrange(n)] = 0
e = min(e, n)
built = rng.sample(range(1, n + 1), e)
print(n, e)
print(*d)
if e:
    print(*built)
for i in range(2, n + 1):
    print(label[up[i - 2] - 1], label[i - 1])
