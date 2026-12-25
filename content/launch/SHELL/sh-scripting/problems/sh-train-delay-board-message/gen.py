import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edges = [-120, -1, 0, 1, 2, 5, 9, 14, 15, 16, 17, 99, 100, 150, 179, 180, 181, 1000, 2000]
print(n)
for _ in range(n):
    if kind == "edge":
        print(rng.choice(edges))
    elif kind == "small":
        print(rng.randint(-3, 20))
    elif kind == "high":
        print(rng.randint(170, 190))
    else:
        print(rng.randint(-120, 2000))
