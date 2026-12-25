import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def run(order):
    got = [0] * n
    mat = 0
    for i in range(1, n):
        if order[i] > order[mat]:
            mat = i
        got[mat] += 1
    return got


if kind in ("hidden", "few", "tweak"):
    order = list(range(n))
    rng.shuffle(order)
    if kind != "few":
        for i in range(n - 1):
            if rng.random() < 0.6 and order[i] > order[i + 1]:
                order[i], order[i + 1] = order[i + 1], order[i]
    w = run(order)
    share = 0.8 if kind == "few" else 0.5
    w = [-1 if rng.random() < share else x for x in w]
    if kind == "tweak":
        w[rng.randrange(n)] = rng.randint(0, n - 1)
elif kind == "random":
    w = [rng.choice([-1, -1, 0, rng.randint(0, n - 1)]) for _ in range(n)]
elif kind == "blank":
    w = [-1] * n
elif kind == "sorted":
    w = run(list(range(n)))
    w = [x if rng.random() < 0.1 else -1 for x in w]
elif kind == "blocks":
    order, at = [], 0
    while at < n:
        size = min(n - at, rng.randint(1, 50))
        order += [at + size] + list(range(at + 1, at + size))
        at += size
    order = [x - 1 for x in order]
    w = [x if x > 0 and rng.random() < 0.5 else -1 for x in run(order)]
elif kind == "last":
    w = [-1] * n
    w[n - 1] = 1 if n > 1 else 0
elif kind == "dead":
    w = [-1] * n
    w[n - 1] = 0
    w[n - 2] = 1
else:
    w = [0] * n
    w[0] = n - 1
print(n)
print(*w)
