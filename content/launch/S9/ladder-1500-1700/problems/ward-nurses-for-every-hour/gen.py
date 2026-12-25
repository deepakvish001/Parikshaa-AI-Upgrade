import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, kind = A[1], A[2]
n = rng.randint(1, 10)
def block():
    l = rng.randint(1, m)
    return (l, rng.randint(l, min(m, l + 3)))
blocks = [block() for _ in range(n)]
def cover(bs):
    c = [0] * (m + 2)
    for l, r in bs:
        c[l] += 1
        c[r + 1] -= 1
    for h in range(1, m + 1):
        c[h] += c[h - 1]
    return c[1:m + 1]
if kind in ("fits", "exact", "dup", "zero", "over"):
    if kind == "dup":
        blocks = [block(), block()] * (n // 2 + 1)
        n = len(blocks)
    full = cover(blocks)
    need = [rng.randint(0, x) for x in full]
    if kind == "exact":
        need = full
    elif kind == "zero":
        need = [0] * m
    elif kind == "over":
        h = rng.randrange(m)
        need[h] = min(n, full[h] + 1)
elif kind == "random":
    need = arr(m, 0, min(3, n))
elif kind in ("same", "stairs", "nested", "late", "wide"):
    n = m
    if kind == "same":
        blocks = [(1, m)] * n
        need = [rng.randint(n // 2, n)] * m
    elif kind == "stairs":
        blocks = [(1, i) for i in range(1, n + 1)]
        need = [(m - h) for h in range(m)]
    elif kind == "nested":
        blocks = [(i, m) if i % 2 else (1, i) for i in range(1, n + 1)]
        need = [rng.randint(0, x) for x in cover(blocks)]
    elif kind == "late":
        blocks = [(1, rng.randint(1, m)) for _ in range(n)]
        need = [x // 2 for x in cover(blocks)]
    else:
        blocks = []
        for _ in range(n):
            l = rng.randint(1, m // 2)
            blocks.append((l, rng.randint(l, m)))
        need = [x * 3 // 4 for x in cover(blocks)]
    rng.shuffle(blocks)
print(m, n)
print(*need)
for l, r in blocks:
    print(l, r)
