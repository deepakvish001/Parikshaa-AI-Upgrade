import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def from_groups(groups):
    p = [0] * n
    for g in groups:
        for i, x in enumerate(g):
            p[x] = g[(i + 1) % len(g)] + 1
    return p
def cut(order, lengths):
    groups, at = [], 0
    for k in lengths:
        if at >= len(order):
            break
        groups.append(order[at:at + k])
        at += k
    if at < len(order):
        groups.append(order[at:])
    return groups
order = list(range(n))
if kind == "random":
    rng.shuffle(order)
    p = [x + 1 for x in order]
elif kind == "identity":
    p = [i + 1 for i in range(n)]
elif kind == "one":
    rng.shuffle(order)
    p = from_groups([order])
elif kind == "shift":
    p = from_groups([order])
elif kind == "reverse":
    p = [n - i for i in range(n)]
elif kind == "opposite":
    m = n // 2
    ring = [2 * i for i in range(m)] + [2 * i + 1 for i in range(m)]
    p = from_groups([ring] + [[x] for x in range(2 * m, n)])
elif kind == "shared":
    rng.shuffle(order)
    k = rng.choice([2, 3, 4])
    p = from_groups(cut(order, [k * rng.randint(1, 3) for _ in range(n)]))
elif kind == "woven":
    k = rng.choice([2, 3])
    p = from_groups([order[r::k] for r in range(k) if order[r::k]])
elif kind == "swaps":
    rng.shuffle(order)
    p = from_groups(cut(order, [2] * n))
elif kind == "many":
    rng.shuffle(order)
    lengths = []
    k = 2
    while sum(lengths) < n:
        if all(k % d for d in range(2, int(k ** 0.5) + 1)):
            lengths.append(k)
        k += 1
    p = from_groups(cut(order, lengths))
elif kind == "halves":
    h = n // 2 - 1
    first = [2 * i for i in range(h)]
    second = [x for x in order if x % 2 == 1 or x >= 2 * h]
    p = from_groups([first, second])
else:
    rng.shuffle(order)
    p = from_groups(cut(order, [rng.randint(1, max(1, n // 3)) for _ in range(n)]))
print(n)
print(*p)
