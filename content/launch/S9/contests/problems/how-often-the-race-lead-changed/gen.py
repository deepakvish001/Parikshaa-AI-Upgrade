import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, speed, kind = A[1], A[2], A[3], A[4], A[5]


def split(total, k):
    cuts = sorted(rng.sample(range(1, total), k - 1))
    parts = [b - a for a, b in zip([0] + cuts, cuts + [total])]
    extra = 0
    for i in range(k):
        parts[i] += extra
        extra = max(0, parts[i] - 10000)
        parts[i] -= extra
    for i in range(k):
        add = min(extra, 10000 - parts[i])
        parts[i] += add
        extra -= add
    return parts


if kind == "walk":
    a = [(top, rng.choice([0, speed])) for _ in range(n)]
    b = [(top, speed // 2) for _ in range(n)]
    m = n
elif kind == "shift":
    a = [(top, rng.choice([0, speed])) for _ in range(n)]
    total = top * n
    b = [(d, speed // 2) for d in split(total, m)]
elif kind == "far":
    half = n // 2
    a = [(top, speed)] * half + [(top, 0)] * (n - half)
    b = [(top, 0)] * half + [(top, speed)] * (n - half)
    b[-1] = (top, speed)
    a[-1] = (top, 0)
    if n % 2:
        b[half] = (top, speed)
    m = n
elif kind == "same":
    a = [(rng.randint(1, top), speed) for _ in range(n)]
    total = sum(d for d, s in a)
    m = min(m, total)
    b = [(d, speed) for d in split(total, m)]
else:
    a = [(rng.randint(1, top), rng.randint(0, speed)) for _ in range(n)]
    total = sum(d for d, s in a)
    m = max(min(m, total), (total + 9999) // 10000)
    b = [(d, rng.randint(0, speed)) for d in split(total, m)]
print(len(a), len(b))
for d, s in a + b:
    print(d, s)
