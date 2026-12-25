import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    if kind == "small":
        r = rng.randint(1, 12)
        l = rng.randint(1, r)
        k = rng.randint(0, 5)
        d = rng.randint(0, 4)
    elif kind == "zero":
        r = rng.randint(1, 30)
        l = rng.randint(1, r)
        k = rng.choice([0, 0, 1, 2])
        d = rng.choice([0, 1, 100000])
    elif kind == "wrap":
        r = rng.randint(1, 30)
        l = rng.randint(1, r)
        k = rng.choice([65537, 65537, 85900, 100000])
        d = rng.choice([65535, 65535, 65536, 100000])
    elif kind == "wide":
        r = rng.randint(90000, 100000)
        l = rng.randint(1, 10)
        k = rng.choice([0, 1, 2, 3, rng.randint(0, 300)])
        d = rng.choice([0, 1, 2, rng.randint(0, 100)])
    elif kind == "top":
        r = 100000
        l = rng.randint(1, 3)
        k = rng.randint(0, 50000)
        d = rng.choice([0, 1])
    elif kind == "far":
        r = rng.randint(1, 100000)
        l = rng.randint(1, r)
        k = rng.choice([0, 1])
        d = 100000
    else:
        r = rng.randint(1, 100000)
        l = rng.randint(1, r)
        k = rng.randint(0, 1000)
        d = rng.randint(0, 200)
    print(l, r, k, d)
