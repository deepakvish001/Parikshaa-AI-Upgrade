import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
walk = []
c = 0
for i in range(n):
    if kind == "up":
        step = 1
    elif kind == "low":
        step = 1 if c == 0 else -1
    elif kind == "lateDrop":
        step = 1 if i < n * 2 // 3 else (-1 if c > 0 else 1)
    else:
        step = 1 if c == 0 or rng.random() < 0.55 else -1
    c += step
    walk.append(c)
seen = [-1] * n
if kind == "blank":
    pass
elif kind == "full":
    seen = walk[:]
elif kind == "lateDrop":
    seen[n - 1] = walk[n - 1]
elif kind == "up":
    seen[n - 1] = walk[n - 1]
else:
    p = rng.choice([0.1, 0.3, 0.6])
    for i in range(n):
        if rng.random() < p:
            seen[i] = walk[i]
if kind == "parity":
    i = rng.randrange(n)
    seen[i] = walk[i] + 1
if kind == "far":
    i = rng.randrange(n)
    seen[i] = walk[i] + 2 * rng.randint(1, 3)
if kind == "wild":
    seen = [rng.choice([-1, -1, -1, rng.randint(0, 5)]) for _ in range(n)]
print(n)
print(*seen)
