import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]


def one():
    a, b = rng.randint(1, T), rng.randint(1, T)
    return (min(a, b), max(a, b))


if kind == "full":
    rows = [(1, T)] * n
elif kind == "tile":
    rows = []
    step = max(1, T // n)
    for i in range(n):
        lo = min(T, 1 + i * step)
        rows.append((lo, T if i == n - 1 else min(T, lo + step - 1)))
    rng.shuffle(rows)
elif kind == "gapend":
    # busy everywhere, free only in the last second
    rows = [(1, T - 1)] + [(rng.randint(1, T - 1), T - 1) for _ in range(n - 1)]
    rng.shuffle(rows)
elif kind == "short":
    rows = []
    for _ in range(n):
        a = rng.randint(1, T)
        rows.append((a, min(T, a + rng.randint(0, max(1, T // n)))))
elif kind == "long":
    rows = [(rng.randint(1, max(1, T // 10)), rng.randint(T - T // 10, T)) for _ in range(n)]
else:
    rows = [one() for _ in range(n)]
print(len(rows), T)
for a, b in rows:
    print(a, b)
