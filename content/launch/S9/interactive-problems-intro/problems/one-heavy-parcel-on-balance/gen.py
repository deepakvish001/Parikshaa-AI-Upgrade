import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    n = rng.randint(2, 6)
elif kind.startswith("small"):
    n = rng.randint(7, 90)
elif kind.startswith("pow"):
    n = max(2, 3 ** rng.randint(1, 18 if "big" in kind or A[0] >= 200 else 8) + rng.randint(-2, 1))
elif kind.startswith("big"):
    n = 10**9 - rng.randint(0, 1000)
else:
    n = rng.randint(100, 10**9)
if kind.endswith("none"):
    p = 0
elif kind.endswith("first"):
    p = 1
elif kind.endswith("last"):
    p = n
else:
    p = rng.randint(1, n)
print(n, p)
