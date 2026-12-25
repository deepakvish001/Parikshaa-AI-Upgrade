import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for k in range(t):
    if kind == "small":
        r, c = rng.randint(1, 9), rng.randint(1, 9)
    elif kind == "shared":
        g = rng.randint(1, 6)
        r, c = g * rng.randint(1, 5) + 1, g * rng.randint(1, 5) + 1
    elif kind == "line":
        r, c = 1, rng.randint(1, 30)
        if rng.random() < 0.5:
            r, c = c, r
    elif kind == "square":
        r = c = rng.randint(1, 25)
    elif kind == "medium":
        r, c = rng.randint(2, 60), rng.randint(2, 60)
    elif kind == "big":
        r, c = rng.randint(1, 10**9), rng.randint(1, 10**9)
    elif kind == "bigshared":
        g = rng.randint(10**4, 10**8)
        top = (10**9 - 1) // g
        r, c = g * rng.randint(1, top) + 1, g * rng.randint(1, top) + 1
    elif kind == "bigline":
        r, c = 1, rng.randint(10**8, 10**9)
        if rng.random() < 0.5:
            r, c = c, r
    elif kind == "fib":
        x, y = 1, 1
        while x + y < 10**9 - 1:
            x, y = y, x + y
        r, c = x + 1, y + 1
        if k % 2:
            r, c = c, r
    elif kind == "maxsquare":
        r = c = 10**9 - k
    elif kind == "maxline":
        r, c = (1, 10**9) if k == 0 else (10**9, 1)
    else:
        r, c = 10**9 - k, 10**9 - (k % 3)
    print(r, c)
