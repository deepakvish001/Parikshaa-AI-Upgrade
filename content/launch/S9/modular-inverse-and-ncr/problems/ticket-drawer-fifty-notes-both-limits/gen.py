import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if kind == "tiny":
    a = rng.randint(0, n)
    b = rng.randint(0, n)
    c = rng.randint(0, 6)
    s = rng.randint(0, c)
elif kind == "fits":
    c = rng.randint(1, 5)
    s = rng.randint(0, c)
    a = rng.randint(c, n)
    b = a + s - rng.randint(0, c)
    b = max(0, b)
elif kind == "narrow":
    a = b = n
    c = rng.choice([1, 2, 3])
    s = rng.randint(0, c)
    b = a + s - rng.randint(0, c)
    b = min(n, max(0, b))
elif kind == "medium":
    a = n
    c = rng.randint(100, 1000)
    s = rng.randint(0, c)
    b = min(n, a + s - rng.randint(0, c))
elif kind == "wide":
    a = b = n
    c = 2 * n
    s = rng.choice([0, n])
elif kind == "lowfloor":
    a = b = n
    c = 2 * n
    s = 0
elif kind == "ceil":
    a = b = n
    c = 200
    s = c
elif kind == "nofit":
    a = n
    b = 0
    c = n - 1
    s = 0
else:
    a = b = n
    c = 2
    s = 1
print(a, b, s, c)
