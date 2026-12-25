import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ids = list(range(1, n + 1))
if kind != "sorted":
    rng.shuffle(ids)
p = [0] * (n + 1)
i = 0
while i < n:
    if kind in ("one", "distinct", "twocol", "same", "sorted", "halfcol"):
        size = n
    elif kind == "fixed":
        size = 1
    elif kind == "pairs":
        size = 2
    elif kind == "two":
        size = max(1, n // 2)
    else:
        size = rng.randint(1, n)
    block = ids[i:i + size]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % len(block)]
    i += size
if kind == "distinct":
    c = list(range(1, n + 1))
    rng.shuffle(c)
elif kind == "same":
    c = [rng.randint(1, n)] * n
elif kind == "twocol":
    c = [rng.randint(1, min(2, n)) for _ in range(n)]
elif kind == "halfcol":
    c = [j // 2 + 1 for j in range(n)]
    rng.shuffle(c)
else:
    c = [rng.randint(1, max(1, min(n, 4))) for _ in range(n)]
print(n)
print(*p[1:])
print(*c)
