import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if kind == "tiny":
    a = rng.randint(1, n)
    s = rng.randint(0, 9)
elif kind == "few":
    a = rng.randint(1, 3)
    s = rng.randint(0, 30)
elif kind == "random":
    a = rng.randint(1, n)
    s = rng.randint(n // 2, n)
elif kind == "max":
    a = s = n
elif kind == "onecounter":
    a, s = 1, n
elif kind == "twocounters":
    a, s = 2, n
elif kind == "manycounters":
    a, s = n, rng.randint(1, 50)
elif kind == "crowd":
    a, s = rng.randint(3, 10), n
else:
    a, s = n // 2, n
print(a, s)
