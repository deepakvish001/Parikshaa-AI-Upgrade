import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
first = rng.choice([0, 1, 100, 5000]) if kind != "late" else 1000000000 - size * n // 2
out = []
if kind in ("strips", "reverse", "hole", "order", "twice"):
    at, cuts = first, []
    for _ in range(n if kind != "twice" else (n + 1) // 2):
        d = rng.randint(1, size)
        cuts.append((at, d))
        at += d
    if kind == "strips":
        rng.shuffle(cuts)
        cuts = [(max(0, a - rng.choice([0, 0, 0, 1, 3])), d) for a, d in cuts]
    if kind == "reverse":
        cuts.reverse()
    if kind == "twice":
        cuts = (cuts + cuts)[:n]
        rng.shuffle(cuts)
    if kind == "hole":
        rest = cuts[1:]
        rng.shuffle(rest)
        cuts = rest + cuts[:1]
    out = cuts
elif kind == "comb":
    half = n // 2
    teeth = [(first + 2 * i * size + size, size) for i in range(half)]
    gaps = [(first + 2 * i * size, size) for i in range(n - half)]
    rng.shuffle(teeth)
    rng.shuffle(gaps)
    out = teeth + gaps
elif kind == "lone":
    out = [(first + 1 + i * (size + 1), size) for i in range(n - 1)]
    rng.shuffle(out)
    out.append((max(0, first - 1), (n + 1) * (size + 1)))
elif kind == "huge":
    first = rng.randint(0, 10**9)
    out = [(rng.randint(0, 10**9), rng.choice([1, 10**9, rng.randint(1, 10**6)]) if rng.random() < 0.1 else rng.randint(1, 1000)) for _ in range(n)]
else:
    wide = max(2, n * size // 2)
    out = [(max(0, first + rng.randint(-size, wide)), rng.randint(1, size)) for _ in range(n)]
print(n, first)
print("\n".join("%d %d" % x for x in out))
