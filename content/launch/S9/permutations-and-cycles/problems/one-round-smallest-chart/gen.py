import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def build(lengths, order=None):
    total = sum(lengths)
    order = order or perm(total)
    p = [0] * total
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
    p = list(range(1, n + 1))
elif kind == "one":
    p = build([n])
elif kind == "pairs":
    p = build(fill(n, [2]))
elif kind == "nearpairs":
    p = build(fill(n, [2]), list(range(1, n + 1)))
elif kind == "reverse":
    p = list(range(n, 0, -1))
elif kind == "blocks":
    p = build(fill(n, [2, 3, 4]), list(range(1, n + 1)))
elif kind == "small":
    p = build(fill(n, [1, 2, 3]))
elif kind == "bigone":
    k = max(1, n // 2)
    order = perm(n)
    p = build([k] + [1] * (n - k), order)
elif kind == "two":
    k = max(1, n // 2)
    p = build([x for x in [k, n - k] if x])
else:
    p = perm(n)
print(n)
print(*p)
