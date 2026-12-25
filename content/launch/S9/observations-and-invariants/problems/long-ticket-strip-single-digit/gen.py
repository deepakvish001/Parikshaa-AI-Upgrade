import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        l = rng.randint(1, 60)
        r = l + rng.randint(0, 40)
    elif kind == "single":
        l = r = rng.randint(1, 2000)
    elif kind == "nine":
        l = 9 * rng.randint(0, 30) + 1
        r = l + 9 * rng.randint(1, 5) - 1
    elif kind == "edge":
        l = rng.randint(90, 101)
        r = l + rng.randint(0, 20)
    elif kind == "huge":
        l = rng.randint(1, 100)
        r = 10**18 - rng.randint(0, 100)
    else:
        l = rng.randint(1, 10**18)
        r = rng.randint(l, 10**18)
    print(l, r)
