import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, clubs, kind = A[1], A[2], A[3]
lanes = perm(n)
b = [0] * n
c = [0] * n


def cycle(members, colour):
    for i, p in enumerate(members):
        b[p - 1] = members[(i + 1) % len(members)]
        c[p - 1] = colour if colour else rng.randint(1, clubs)


def cut(items, size, colour_of):
    i, k = 0, 0
    while i < len(items):
        part = items[i : i + size]
        cycle(part, colour_of(k))
        i += size
        k += 1


if kind == "pairs":
    cut(lanes, 2, lambda k: rng.randint(1, clubs))
elif kind == "heavy":
    # most one-club cycles belong to club 1, the rest stand right with another club
    big = n * 3 // 4
    cut(lanes[:big], 2, lambda k: 1)
    for p in lanes[big:]:
        cycle([p], 2)
elif kind == "even":
    cut(lanes, 2, lambda k: k % max(2, clubs) + 1)
elif kind == "half":
    big = n // 2
    cut(lanes[:big], 3, lambda k: 1)
    cut(lanes[big:], 2, lambda k: rng.randint(2, max(2, clubs)))
elif kind == "one":
    cut(lanes, rng.randint(2, 4), lambda k: 1)
elif kind == "long":
    cycle(lanes, 0)
elif kind == "longone":
    cycle(lanes[:-1], 1)
    cycle(lanes[-1:], 2)
elif kind == "lone":
    # one fixed athlete of another club has to open every cycle
    cut(lanes[:-1], 2, lambda k: 1)
    cycle(lanes[-1:], 2)
elif kind == "sorted":
    for p in lanes:
        cycle([p], 0)
else:
    order = perm(n)
    b = order
    c = arr(n, 1, clubs)
print(n)
print(*b)
print(*[min(v, n) for v in c])
