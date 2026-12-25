import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        s1, p1, s2, p2 = rng.randint(0, 30), rng.randint(1, 9), rng.randint(0, 30), rng.randint(1, 9)
    elif kind == "gap":
        p1, p2 = rng.randint(1, 12), rng.randint(1, 12)
        s1, s2 = rng.randint(0, 3), rng.randint(100, 400)
        if rng.random() < 0.5:
            s1, s2 = s2, s1
    elif kind == "never":
        g = rng.randint(2, 5)
        p1, p2 = g * rng.randint(1, 6), g * rng.randint(1, 6)
        s1 = rng.randint(0, 50)
        s2 = s1 + g * rng.randint(0, 9) + rng.randint(1, g - 1)
    elif kind == "far":
        g = 1
        p1, p2 = rng.randint(990, 1000), rng.randint(990, 1000)
        s1, s2 = rng.randint(0, 10**12), rng.randint(0, 10**12)
    elif kind == "coprime":
        p1, p2 = rng.choice([(997, 991), (1000, 999), (983, 977), (1, 1000), (1000, 1)])
        s1, s2 = 10**12 - rng.randint(0, 2000), rng.randint(0, 10**12)
    else:
        p1, p2 = 1000, 1000
        s1 = rng.randint(0, 10**12)
        s2 = rng.randint(0, 10**12)
    print(s1, p1, s2, p2)
