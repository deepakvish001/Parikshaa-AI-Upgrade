import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(0, n)
p = rng.randint(0, max(0, k - 1))
if kind == "tight":
    k = rng.randint((n + 1) // 2, n)
    p = max(0, 2 * k - 1 - n)
elif kind == "short":
    k = rng.randint((n + 1) // 2, n)
    p = max(0, 2 * k - 2 - n)
elif kind == "none":
    k, p = 0, rng.choice([0, 0, 1, 2])
elif kind == "many":
    k = rng.randint(1, n)
    p = k + rng.randint(0, 1)
elif kind == "chain":
    k = rng.randint(1, n)
    p = k - 1
elif kind == "full":
    k, p = n, n - 1
elif kind == "apart":
    k, p = (n + 1) // 2, 0
print(n, k, p)
