import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "differ", "same", "one"):
    bags = 1 if kind == "one" else rng.randint(0, 4)
    a = [0] * n
    for _ in range(bags):
        a[rng.randrange(n)] += 1
    b = [0] * n
    for _ in range(bags + (kind == "differ")):
        b[rng.randrange(n)] += 1
    if kind == "same":
        b = list(a)
elif kind == "turn":
    a = [0] * n
    for _ in range(4):
        a[rng.randrange(n)] += 1
    b = a[-1:] + a[:-1]
elif kind == "far":
    a = [0] * n
    b = [0] * n
    a[0] = 10**9
    b[n // 2] = 10**9 - 1
    b[n // 2 - 1] = 1
elif kind == "heavy":
    a = [rng.randint(0, 10**9) for _ in range(n)]
    b = a[::-1]
    rng.shuffle(b)
else:
    a = [10**9] * (n // 2) + [0] * (n - n // 2)
    b = a[::-1]
    if kind == "short":
        b[0] = b[0] + 1 if b[0] < 10**9 else b[0] - 1
print(n)
print(*a)
print(*b)
