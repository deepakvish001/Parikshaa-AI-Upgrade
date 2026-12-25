import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, x, q, kind = A[1], A[2], A[3], A[4]
if x < 0:
    x = rng.randrange(n)
out = []
for i in range(q):
    if kind == "mix":
        out.append((rng.choice((1, 2)), rng.randrange(n)))
    elif kind == "few":
        out.append((rng.choice((1, 2)), rng.choice((0, 1, n // 2, n - 1)) % n))
    elif kind == "turns":
        out.append((1, rng.randrange(n)))
    elif kind == "crosses":
        out.append((2, rng.randrange(n)))
    elif kind == "still":
        out.append((1, 0))
    elif kind == "home":
        out.append((2, 2 * x % n))
    elif kind == "both":
        out.append((2, 2 * x % n) if rng.random() < 0.5 else (1, 0))
    elif kind == "pairs":
        out.append((2, (2 * x + i % 2) % n))
    elif kind == "rare":
        out.append((1, 1) if rng.random() < 0.9 else (2, rng.randrange(n)))
    else:
        out.append((2, rng.randrange(n)) if rng.random() < 0.05 else (1, 0))
print(n, x, q)
for a, b in out:
    print(a, b)
