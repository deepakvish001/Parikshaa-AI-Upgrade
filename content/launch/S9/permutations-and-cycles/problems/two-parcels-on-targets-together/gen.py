import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
def build(lengths):
    order = perm(sum(lengths))
    p = [0] * len(order)
    s = 0
    groups = []
    for size in lengths:
        g = order[s:s + size]
        s += size
        groups.append(g)
        for j in range(size):
            p[g[j] - 1] = g[(j + 1) % size]
    return p, groups

if kind == "one":
    lengths = [n]
elif kind == "two" or kind == "far":
    lengths = [x for x in [n // 2 + 1, n - n // 2 - 1] if x]
elif kind == "shared":
    lengths = []
    left = n
    while left:
        x = min(left, rng.choice([4, 6, 2]) if n < 100 else rng.choice([9000, 6000, 12000]))
        lengths.append(x)
        left -= x
elif kind == "home":
    lengths = [1] * n
elif kind == "three":
    lengths = [x for x in [n // 3, n // 3 - 1, n - 2 * (n // 3) + 1] if x > 0]
else:
    lengths = []
    left = n
    while left:
        x = rng.randint(1, left)
        lengths.append(x)
        left -= x
p, groups = build(lengths)
big = sorted(groups, key=len, reverse=True)
print(n, q)
print(*p)
for j in range(q):
    g = rng.choice(groups)
    h = rng.choice(groups)
    if kind in ("far", "shared") and len(big) > 1:
        g, h = big[0], big[1]
        if rng.random() < 0.5:
            g, h = h, g
    a, x, b, y = rng.choice(g), rng.choice(g), rng.choice(h), rng.choice(h)
    r = rng.random()
    if kind == "far" and r < 0.9:
        i = g.index(a)
        x = g[i - 1]
        i = h.index(b)
        y = h[(i + rng.randint(0, 3)) % len(h)]
    elif r < 0.08:
        x = rng.randint(1, n)
    elif r < 0.14:
        x, y = a, b
    elif r < 0.2:
        b = a
    print(a, x, b, y)
