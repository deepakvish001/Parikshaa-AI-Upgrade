import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def cycles(sizes):
    order = perm(n)
    to = [0] * n
    at = 0
    for s in sizes:
        part = order[at:at + s]
        at += s
        for j in range(s):
            to[part[j] - 1] = part[(j + 1) % s]
    return to
if kind == "random":
    to = perm(n)
    k = rng.randint(0, n)
elif kind == "all":
    to = perm(n)
    k = n
elif kind == "one":
    to = cycles([n])
    k = rng.choice([n, max(0, n - 1), n // 2])
elif kind == "twos":
    to = cycles([2] * (n // 2) + [1] * (n % 2))
    k = rng.choice([n, rng.randint(0, n)])
elif kind == "identity":
    to = list(range(1, n + 1))
    k = rng.randint(0, n)
elif kind == "none":
    to = perm(n)
    k = 0
else:
    to = cycles([n])
    k = n // 2
u = perm(n)[:k]
if kind == "tail":
    u = sorted(u, reverse=True)
print(n, k)
print(*to)
if k:
    print(*u)
