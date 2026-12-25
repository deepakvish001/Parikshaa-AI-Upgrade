import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, hk, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    x, y, k = rng.randint(0, hi), rng.randint(0, hi), rng.randint(1, hk)
    if kind == "equal":
        y = x
    elif kind == "zero":
        if rng.random() < 0.5:
            x = 0
        else:
            y = 0
    elif kind == "near":
        # the two raid counts differ by at most one
        q = rng.randint(1, max(1, hi // k - 2))
        x = min(hi, (q + rng.randint(0, 1)) * k - rng.randint(0, k - 1))
        y = min(hi, (q + rng.randint(0, 1)) * k - rng.randint(0, k - 1))
    elif kind == "exact":
        x, y = x // k * k, y // k * k
    elif kind == "huge":
        x, y, k = hi - rng.randint(0, 3), hi - rng.randint(0, 3), 1
    print(x, y, k)
