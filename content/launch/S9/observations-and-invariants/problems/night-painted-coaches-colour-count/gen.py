import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    c = rng.choice("RGB")
    if kind == "small":
        l = rng.randint(1, 30)
        r = l + rng.randint(0, 20)
    elif kind == "single":
        l = r = rng.randint(1, 500)
    elif kind == "pair":
        l = rng.randint(1, 800)
        r = l + rng.randint(1, 2)
    elif kind == "mid":
        l = rng.randint(1, 2000)
        r = rng.randint(l, 2187)
    elif kind == "tiny_far":
        l = rng.randint(10**17, 10**18 - 10)
        r = l + rng.randint(0, 4)
    elif kind == "huge":
        l = rng.randint(1, 100)
        r = 10**18 - rng.randint(0, 100)
    else:
        l = rng.randint(1, 10**18)
        r = rng.randint(l, 10**18)
    print(l, r, c)
