import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, a, b, kind = A[0], A[1], A[2], A[3]
top = 1000000
if kind in ("small", "dup", "same", "apart"):
    top = max(12, a + b)
def pick(k, lo, hi):
    return [rng.randint(lo, hi) for _ in range(k)]
if kind == "apart":
    x = pick(a, 1, top)
    y = pick(b, top + 1, 2 * top)
elif kind == "same":
    x = rng.sample(range(1, top + 1), a)
    y = [rng.choice(x) for _ in range(b)] if x else pick(b, 1, top)
    if a and b >= a:
        y = x + [rng.choice(x) for _ in range(b - a)]
        rng.shuffle(y)
elif kind == "dup":
    pool = pick(max(2, (a + b) // 4), 1, top)
    x = [rng.choice(pool) for _ in range(a)]
    y = [rng.choice(pool) for _ in range(b)]
elif kind == "wide":
    pool = [rng.randint(1, 10 ** rng.randint(1, 6)) for _ in range(a + b)]
    x = [rng.choice(pool) for _ in range(a)]
    y = [rng.choice(pool) for _ in range(b)]
else:
    x = pick(a, 1, top)
    y = pick(b, 1, top)
print(a, b)
for v in x + y:
    print(v)
