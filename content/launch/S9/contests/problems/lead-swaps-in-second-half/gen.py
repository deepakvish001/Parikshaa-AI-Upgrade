import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    p = rng.randint(1, max(1, hi // 3))
    q = rng.randint(0, p - 1)
    a, b = rng.randint(p, hi), rng.randint(q, hi)
    if kind == "close":
        a = rng.randint(p, hi - 1)
        b = max(q, a + rng.randint(-1, 1))
    elif kind == "blue-short":
        b = rng.randint(q, min(hi, p + 1))
    elif kind == "red-still":
        a = p
    elif kind == "huge":
        p = rng.randint(1, 3)
        q = p - 1
        a = hi - rng.randint(0, 3)
        b = hi - rng.randint(0, 3)
    print(p, q, a, b)
