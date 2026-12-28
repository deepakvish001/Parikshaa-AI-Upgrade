import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]


def text(n):
    return ".".join(str(n >> s & 255) for s in (24, 16, 8, 0))


RANGES = [(0x0A000000, 8), (0xAC100000, 12), (0xC0A80000, 16), (0xC0000200, 24), (0xC6336400, 24), (0xCB007100, 24)]
SPAN = {"wide": (0, 7), "narrow": (28, 32), "middle": (9, 27)}
out = [str(t)]
for i in range(t):
    lo, hi = SPAN.get(kind, (0, 32))
    p = rng.randint(lo, hi)
    if kind == "bytes":
        p = rng.choice([0, 8, 16, 24, 32])
    if kind == "ends":
        p = [0, 1, 31, 32][i % 4]
    if rng.random() < 0.5 and kind not in ("wide", "ends", "high"):
        base, fixed = rng.choice(RANGES)
        n = base + rng.randrange(2 ** (32 - fixed))
    else:
        n = rng.randrange(2 ** 31 if kind == "high" else 0, 2 ** 32)
    size = 2 ** (32 - p)
    first = n // size * size
    m = q if kind == "full" else rng.randint(1, q)
    near = [first - 1, first, first + size - 1, first + size, n, first + size // 2, first - size, first + 2 * size - 1]
    row = []
    for _ in range(m):
        r = rng.random()
        if r < 0.5:
            x = rng.choice(near)
        elif r < 0.75:
            x = first + rng.randrange(size)
        elif r < 0.9:
            x = n ^ (1 << rng.randrange(32))
        else:
            x = rng.randrange(2 ** 32)
        row.append(text(x if 0 <= x < 2 ** 32 else n))
    out += [text(n) + "/" + str(p), str(m), " ".join(row)]
print("\n".join(out))
