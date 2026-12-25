import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def pick(k, lo, hi):
    return [rng.randint(lo, hi) for _ in range(k)]
a = pick(n, -3, 3)
b = pick(n, -3, 3)
pipes = []
def two():
    return tuple(rng.sample(range(1, n + 1), 2))
if kind == "random" and n > 1:
    pipes = [two() for _ in range(rng.randint(0, n + 1))]
elif kind == "path":
    pipes = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    pipes = [(1, i) for i in range(2, n + 1)]
elif kind == "cycle" and n > 2:
    pipes = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "fixable":
    pipes = [two() for _ in range(n)] if n > 1 else []
    b = list(a)
    for u, v in pipes:
        d = rng.randint(-2, 2)
        b[u - 1] += d
        b[v - 1] += d
elif kind == "nopipe":
    b = [x if rng.random() < 0.5 else x + 2 for x in a]
elif kind in ("bigpath", "bigstar", "pairs", "bigcycle", "bigfix"):
    a = pick(n, -10**9, 10**9)
    b = pick(n, -10**9, 10**9)
    order = perm(n)
    if kind == "bigpath":
        pipes = [(order[i], order[i + 1]) for i in range(n - 1)]
    elif kind == "bigstar":
        pipes = [(order[0], order[i]) for i in range(1, n)]
        a = [-10**9] * n
        b = [10**9] * n
    elif kind == "bigcycle":
        pipes = [(order[i], order[(i + 1) % n]) for i in range(n)]
    elif kind == "pairs":
        a = [0] * n
        b = [0] * n
        pipes = []
        for i in range(0, n - 3, 4):
            four = order[i : i + 4]
            pipes += [(four[j], four[j + 1]) for j in range(3)]
            for j, u in enumerate(four):
                sign = 1 if j % 2 == 0 else -1
                a[u - 1], b[u - 1] = -sign * 2**29, sign * 2**29
    else:
        pipes = [(order[i], order[i + 1]) for i in range(n - 1)]
        a = [0] * n
        b = [0] * n
        for u, v in pipes:
            d = rng.randint(-10**8, 10**8)
            b[u - 1] += d
            b[v - 1] += d
print(n, len(pipes))
print(*a)
print(*b)
for u, v in pipes:
    print(u, v)
