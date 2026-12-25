import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
low = n + n // 2 if k > 1 else n
high = n * (k + 1) - low if k > 1 else n
if kind == "random":
    s = rng.randint(max(1, low), max(low, high))
elif kind == "low":
    s = low
elif kind == "high":
    s = high
elif kind == "near-high":
    s = high - rng.randint(0, 1)
elif kind == "over":
    s = high + 1
elif kind == "under":
    s = max(1, low - 1)
elif kind == "middle":
    s = n * (k + 1) // 2 + rng.randint(0, 1)
else:
    s = rng.randint(1, n * k)
print(n, k, max(1, min(s, 10**14)))
