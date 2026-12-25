import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        x, n = rng.randint(-10, 10), rng.randint(0, 30)
    elif kind == "negative":
        x, n = -rng.randint(1, 50), rng.randint(0, 60)
    elif kind == "mid":
        x, n = rng.randint(-1000, 1000), rng.randint(0, 500)
    elif kind == "huge":
        x = rng.choice([10**9, -10**9, 10**9 - 1, -10**9 + 1])
        n = 10**9 - rng.randint(0, 7)
    else:
        x, n = rng.randint(-10**9, 10**9), rng.randint(0, 10**9)
    print(x, n)
