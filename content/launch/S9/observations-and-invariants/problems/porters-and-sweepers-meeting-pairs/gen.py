import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k, side = A[1], A[2], A[3]
R = rng.randint(2, side)
C = rng.randint(2, side)
if kind == "max":
    R = C = side
print(R, C, k)
for i in range(k):
    r, c = rng.randint(1, R), rng.randint(1, C)
    t = rng.choice("PS")
    if kind == "porters":
        t = "P"
    elif kind == "sweepers":
        t = "S"
    elif kind == "same":
        r, c = 1, 1
    elif kind == "max":
        r, c = R, C
        t = "P"
    elif kind == "onecolour":
        if (r + c) % 2:
            r = r - 1 if r > 1 else r + 1
    elif kind == "mostly":
        t = "P" if i % 7 else "S"
    print(t, r, c)
