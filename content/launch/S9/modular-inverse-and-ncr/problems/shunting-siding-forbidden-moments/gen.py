import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
limit = 1500
chosen = set()


def add(i, j):
    if 0 <= j <= i <= n and (i, j) != (0, 0):
        chosen.add((i, j))


if kind == "tiny":
    n = rng.randint(1, n)
    cells = [(i, j) for i in range(n + 1) for j in range(i + 1) if (i, j) != (0, 0)]
    for i, j in rng.sample(cells, rng.randint(0, min(len(cells), rng.choice([1, 3, 8])))):
        if (i, j) != (n, n) or rng.random() < 0.2:
            add(i, j)
elif kind == "random":
    while len(chosen) < limit:
        i = rng.randint(1, n)
        j = rng.randint(0, i)
        if (i, j) != (n, n):
            add(i, j)
elif kind == "nearline":
    while len(chosen) < limit:
        i = rng.randint(1, n - 1)
        add(i, max(0, i - rng.randint(0, 3)))
elif kind == "start":
    i = 1
    while len(chosen) < limit:
        for j in range(i + 1):
            if len(chosen) < limit and rng.random() < 0.5:
                add(i, j)
        i += 1
elif kind == "end":
    while len(chosen) < limit:
        i = n - rng.randint(0, 80)
        j = i - rng.randint(0, 80)
        if (i, j) != (n, n):
            add(i, j)
elif kind == "diag":
    for i in range(1, min(n, limit + 1)):
        add(i, i)
elif kind == "goal":
    add(n, n)
    while len(chosen) < limit:
        i = rng.randint(1, n)
        add(i, rng.randint(0, i))
elif kind == "none":
    pass
elif kind == "wall":
    d = 40
    for j in range(0, d + 1):
        add(d, j)
else:
    for i in range(1, limit + 1):
        add(i * (n // (limit + 1)), 0)
out = list(chosen)
rng.shuffle(out)
print(n, len(out))
for i, j in out:
    print(i, j)
