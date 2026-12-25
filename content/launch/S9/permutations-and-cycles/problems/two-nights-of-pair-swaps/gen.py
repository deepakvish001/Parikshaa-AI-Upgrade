import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def build(lengths):
    order = perm(sum(lengths))
    p = [0] * len(order)
    at = 0
    for size in lengths:
        g = order[at:at + size]
        at += size
        for j in range(size):
            p[g[j] - 1] = g[(j + 1) % size]
    return p

def fill(total, sizes):
    out = []
    while total:
        x = min(total, rng.choice(sizes))
        out.append(x)
        total -= x
    return out

if kind == "home":
    lengths = [1] * n
elif kind == "one":
    lengths = [n]
elif kind == "pairs":
    lengths = fill(n, [2])
elif kind == "threes":
    lengths = fill(n, [3])
elif kind == "small":
    lengths = fill(n, [1, 2, 3])
elif kind == "mixed":
    lengths = fill(n, [1, 1, 1, 2])
elif kind == "hundreds":
    lengths = fill(n, [100])
else:
    lengths = []
    left = n
    while left:
        x = rng.randint(1, left)
        lengths.append(x)
        left -= x
p = perm(n) if kind == "shuffle" else build(lengths)
print(n)
print(*p)
