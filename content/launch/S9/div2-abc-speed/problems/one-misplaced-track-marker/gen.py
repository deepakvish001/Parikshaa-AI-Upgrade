import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "first", "last", "mid", "clean", "two"):
    g = rng.randint(2, 9)
    start = rng.randint(1, g)
    if kind == "small":
        x = rng.sample(range(1, 41), n)
    elif kind == "clean":
        x = [start + g * i for i in rng.sample(range(0, 30), n)]
    elif kind == "two":
        x = [start + g * i for i in rng.sample(range(0, 30), n - 2)]
        x += rng.sample([v for v in range(1, 300) if (v - start) % g], 2)
    else:
        base = [start + g * i for i in rng.sample(range(2, 30), n - 1)]
        lo, hi = min(base), max(base)
        if kind == "first":
            pool = [v for v in range(1, lo) if (v - start) % g]
        elif kind == "last":
            pool = [v for v in range(hi + 1, hi + 40) if (v - start) % g]
        else:
            pool = [v for v in range(lo + 1, hi) if (v - start) % g]
        x = base + [rng.choice(pool)]
else:
    if kind == "rand":
        x = rng.sample(range(1, 10**9), n)
    else:
        g = 9973
        x = [5 + g * i for i in rng.sample(range(10, (10**9 - 100000) // g), n - 1)]
        if kind == "bigfirst":
            x.append(7)
        elif kind == "biglast":
            x.append(10**9)
        elif kind == "bigmid":
            x.append(max(x) - 1)
        elif kind == "bigclean":
            x.append(5 + g)
        else:
            x = [2 + 3 * i for i in range(n)]
rng.shuffle(x)
print(len(x))
print(*x)
