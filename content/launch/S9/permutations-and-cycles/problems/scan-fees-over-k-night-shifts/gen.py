import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ids = list(range(1, n + 1))
rng.shuffle(ids)
p = [0] * (n + 1)
i = 0
while i < n:
    if kind in ("one", "onemax", "zeros", "bigk", "spike"):
        s = n
    elif kind == "fixed":
        s = 1
    elif kind == "pairs":
        s = 2
    elif kind == "two":
        s = max(1, n // 2)
    else:
        s = rng.randint(1, n)
    block = ids[i:i + s]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % len(block)]
    i += len(block)
small = n <= 30
if kind == "onemax":
    k = n * ((40 if small else 10**9) // n) - 1
    k = max(1, k)
elif kind == "bigk":
    k = 200 if small else 10**9
else:
    k = rng.randint(1, 40) if small else rng.randint(10**8, 10**9)
if kind == "zeros":
    f = [0] * n
elif kind == "spike":
    f = [0] * n
    f[rng.randrange(n)] = 1000
elif kind in ("onemax", "bigk"):
    f = [rng.randint(990, 1000) for _ in range(n)]
else:
    f = [rng.randint(0, 1000) for _ in range(n)]
print(n, k)
print(*p[1:])
print(*f)
