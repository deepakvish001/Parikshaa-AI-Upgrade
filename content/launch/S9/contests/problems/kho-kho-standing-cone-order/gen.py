import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**9 if n > 100 else 40
if kind == "small":
    flips = [tuple(sorted((rng.randint(1, 15), rng.randint(1, 15)))) for _ in range(n)]
    hi = 16
elif kind == "same":
    pool = [tuple(sorted((rng.randint(1, 8), rng.randint(1, 8)))) for _ in range(3)]
    flips = [rng.choice(pool) for _ in range(n)]
    hi = 10
elif kind == "touch":
    cuts = [1 + 3 * i for i in range(6)]
    flips = []
    for _ in range(n):
        i = rng.randrange(5)
        flips.append((cuts[i], cuts[i + 1] - 1))
    hi = 18
elif kind == "nested":
    flips = [(i + 1, top - i) for i in range(n)]
    hi = (n + 1) // 2 * 2
elif kind == "dots":
    cells = rng.sample(range(1, 10 * n), n)
    flips = [(x, x) for x in cells]
    hi = n
elif kind == "comb":
    flips = [(4 * i + 1, 4 * i + 2) for i in range(n)]
    rng.shuffle(flips)
    hi = 2 * n
elif kind == "twice":
    half = [tuple(sorted((rng.randint(1, top), rng.randint(1, top)))) for _ in range(n // 2)]
    flips = half * 2 + [(5, 9)] * (n - 2 * len(half))
    rng.shuffle(flips)
    hi = 8
else:
    flips = [tuple(sorted((rng.randint(1, top), rng.randint(1, top)))) for _ in range(n)]
    hi = top
if kind == "small" or kind == "same" or kind == "touch":
    asks = [rng.randint(1, hi) for _ in range(q)]
elif kind in ("comb", "dots"):
    asks = [rng.randint(max(1, hi - hi // 4), hi + 1) for _ in range(q)]
else:
    asks = [rng.randint(1, min(top, max(1, hi))) for _ in range(q)]
print(n, q)
for f in flips:
    print(*f)
print(*asks)
