import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
items = []
if kind == "small":
    P = rng.randint(1, 12)
    for _ in range(n):
        x = rng.randint(0, 30)
        items.append((x, x + rng.randint(0, P + 2)))
elif kind == "short":
    P = rng.randint(8, 30)
    for _ in range(n):
        x = rng.randint(0, 60)
        items.append((x, x + rng.randint(0, 3)))
elif kind == "wrap":
    P = rng.randint(5, 15)
    for _ in range(n):
        x = P * rng.randint(0, 3) + P - rng.randint(1, 3)
        items.append((x, x + rng.randint(1, 4)))
elif kind == "edge":
    P = rng.randint(2, 8)
    for _ in range(n):
        x = rng.randint(0, 20)
        items.append((x, x + rng.choice([P - 2, P - 1, P, P + 1]) if P > 2 else x + 1))
elif kind == "points":
    P = big
    for _ in range(n):
        x = rng.randint(0, big)
        items.append((x, x))
elif kind == "large":
    P = rng.randint(big // 4, big // 2)
    for _ in range(n):
        x = rng.randint(0, big - 1)
        items.append((x, rng.randint(x, min(big, x + P))))
elif kind == "full":
    P = big
    items = [(0, big - 1)] * n
elif kind == "one":
    P = 1
    for _ in range(n):
        x = rng.randint(0, big)
        items.append((x, rng.randint(x, big)))
elif kind == "huge":
    P = big - 7
    for _ in range(n):
        x = rng.randint(0, 100)
        items.append((x, rng.randint(big // 2, big // 2 + 100)))
else:
    P = 1000
    for _ in range(n):
        x = rng.randint(0, big - 2000)
        items.append((x, x + rng.randint(0, 900)))
print(n, P)
for x, y in items:
    print(x, y)
