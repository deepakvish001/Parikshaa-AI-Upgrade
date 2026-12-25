import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        print(rng.randint(0, 20), rng.randint(1, 8))
    elif kind == "exact":
        k = rng.randint(1, 50)
        print(k * rng.randint(0, 50), k)
    elif kind == "below":
        print(rng.randint(0, 20), rng.randint(21, 100))
    elif kind == "near":
        k = rng.randint(2, 100)
        print(k * rng.randint(1, 100) + rng.choice([-1, 1]), k)
    elif kind == "big":
        print(rng.randint(10**11, 10**12), rng.randint(1, 10**6))
    else:
        print(10**12 - rng.randint(0, 3), rng.choice([1, 2, 7, 999999, 10**6]))
