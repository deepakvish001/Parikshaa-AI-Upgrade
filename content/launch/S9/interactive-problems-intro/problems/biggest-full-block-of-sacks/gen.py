import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    R, C = rng.randint(1, 4), rng.randint(1, 4)
elif kind.startswith("small"):
    R, C = rng.randint(1, 14), rng.randint(1, 14)
else:
    R = C = 10**5
if kind.endswith("wide"):
    R = rng.randint(1, 3)
    C = max(C, 8)
if kind.endswith("tall"):
    C = rng.randint(1, 3)
    R = max(R, 8)
if kind.endswith("full"):
    lens = [C] * R
elif kind.endswith("empty"):
    lens = [0] * R
elif kind.endswith("stairs"):
    lens = [max(0, min(C, C - i * C // R)) for i in range(R)]
elif kind.endswith("ties"):
    top = min(C, 12)
    lens = [top // (i + 1) for i in range(R)]
elif kind.endswith("narrow"):
    lens = sorted((rng.randint(0, min(C, 3)) for _ in range(R)), reverse=True)
elif kind.endswith("high"):
    lens = sorted((rng.randint(C - C // 20, C) for _ in range(R)), reverse=True)
else:
    lens = sorted((rng.randint(0, C) for _ in range(R)), reverse=True)
print(R, C)
print(*lens)
