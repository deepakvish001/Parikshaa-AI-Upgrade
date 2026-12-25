import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    k = rng.randint(1, 6)
    M = rng.randint(1, 30)
    S = rng.randint(1, k * M + 3)
elif kind == "nice":
    g = rng.randint(2, 20)
    k = rng.randint(1, 6)
    M = g * rng.randint(1, 4) + rng.randint(0, g - 1)
    S = g * rng.randint(k, k * (M // g))
elif kind == "full":
    k = rng.randint(1, 8)
    M = rng.randint(1, 40)
    S = k * M + rng.randint(-1, 1)
    S = max(1, S)
elif kind == "prime":
    S, k, M = 999999999989, rng.randint(2, 4), 10**12
elif kind == "comp":
    S, k, M = 963761198400, rng.randint(3, 50000), rng.randint(10**7, 10**12)
elif kind == "cap":
    S, k, M = 10**12, 50000, rng.randint(2 * 10**7, 3 * 10**7)
elif kind == "none":
    k = 50000
    M = rng.randint(1, 10**6)
    S = k * M + rng.randint(1, 1000)
elif kind == "twice":
    S, k, M = 2 * 999999999989, 2, 10**12
    S, k = 999999999958, 2
else:
    k = rng.randint(1, 50000)
    M = rng.randint(10**7, 10**12)
    S = rng.randint(k, min(10**12, k * M))
print(S, k, M)
