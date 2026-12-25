import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, top = A[1], A[2]
k = rng.randint(1, top)
n = rng.randint(1, top)
d = rng.randint(1, top)
if kind == "multiple":
    k = rng.randint(1, max(1, top // 3))
    n = k * rng.randint(1, max(1, top // k))
elif kind == "onetrip":
    n = rng.randint(1, k)
elif kind == "single":
    k = 1
elif kind == "over":
    k = rng.randint(1, max(1, top // 3))
    n = min(top, k * rng.randint(1, max(1, top // k)) + 1)
elif kind == "huge":
    n, k, d = top, rng.randint(1, 3), top - rng.randint(0, 5)
print(n, k, d)
