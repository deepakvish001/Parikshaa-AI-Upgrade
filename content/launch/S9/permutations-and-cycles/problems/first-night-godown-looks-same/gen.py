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
    s = 0
    groups = []
    for size in lengths:
        g = order[s:s + size]
        s += size
        groups.append(g)
        for j in range(size):
            p[g[j] - 1] = g[(j + 1) % size]
    return p, groups

def split(total):
    out = []
    while total:
        x = rng.randint(1, total)
        out.append(x)
        total -= x
    return out

lengths = split(n)
if kind in ("one", "oneblock", "onespot"):
    lengths = [n]
if kind == "fixed":
    lengths = [1] * n
if kind == "pairs":
    lengths = [2] * (n // 2) + [1] * (n % 2)
if kind in ("primes", "primeblocks"):
    lengths = []
    total = 0
    d = 2
    while total + d <= n:
        if all(d % e for e in range(2, int(d ** 0.5) + 1)):
            lengths.append(d)
            total += d
        d += 1
    lengths += [1] * (n - total)
if kind == "shared":
    lengths = []
    left = n
    while left:
        x = min(left, rng.choice([4, 6, 8, 12, 9, 18]))
        lengths.append(x)
        left -= x
if kind == "big_shared":
    lengths = []
    left = n
    size = 30
    while left:
        x = min(left, size)
        lengths.append(x)
        left -= x
        size += 30
p, groups = build(lengths)
c = [0] * n
for g in groups:
    size = len(g)
    if kind in ("primes", "one", "shared", "big_shared", "pairs", "fixed"):
        word = [1] + [2] * (size - 1) if kind != "fixed" else [rng.randint(1, n)]
    elif kind == "onespot":
        word = [1] * size
        word[rng.randrange(size)] = 2 if n > 1 else 1
    elif kind in ("oneblock", "primeblocks", "random"):
        step = rng.choice([d for d in range(1, size + 1) if size % d == 0])
        base = [rng.randint(1, min(3, n)) for _ in range(step)]
        word = base * (size // step)
    else:
        word = [rng.randint(1, min(2, n)) for _ in range(size)]
    for shelf, colour in zip(g, word):
        c[shelf - 1] = min(colour, n)
if kind == "equal":
    c = [1] * n
print(n)
print(*p)
print(*c)
