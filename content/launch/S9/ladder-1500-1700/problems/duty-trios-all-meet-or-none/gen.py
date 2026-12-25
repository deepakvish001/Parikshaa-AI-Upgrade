import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
iv = []
for i in range(n):
    if kind == "small":
        a, b = rng.randint(1, 10), rng.randint(1, 10)
    elif kind == "points":
        a = b = rng.randint(1, 4)
    elif kind == "chain":
        a, b = i + 1, i + 2
    elif kind == "apart":
        a, b = 3 * i + 1, 3 * i + 2
    elif kind == "nested":
        a, b = i + 1, 10**9 - i
    elif kind == "clusters":
        a = rng.choice([1, 1000, 2000]) + rng.randint(0, 5)
        b = a + rng.randint(0, 8)
    elif kind == "big":
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
    elif kind == "short":
        a = rng.randint(1, 3 * n)
        b = a + rng.randint(0, 3)
    else:
        a, b = 1, 10**9
    iv.append((min(a, b), max(a, b)))
rng.shuffle(iv)
print(n)
for a, b in iv:
    print(a, b)
