import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ids = list(range(1, n + 1))
rng.shuffle(ids)
sizes = []
left = n
while left:
    if kind in ("one", "onehalf"):
        s = left
    elif kind == "fixed":
        s = 1
    elif kind == "pairs":
        s = 2
    elif kind == "triples":
        s = 3
    elif kind == "mix":
        s = 2 if len(sizes) % 2 == 0 else max(2, n // 3)
    elif kind == "stairs":
        s = len(sizes) + 1
    else:
        s = rng.randint(1, max(1, n // 2))
    s = min(s, left)
    sizes.append(s)
    left -= s
p = [0] * (n + 1)
i = 0
for s in sizes:
    block = ids[i:i + s]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % s]
    i += s
home = sum(1 for j in range(1, n + 1) if p[j] == j)
if kind in ("pairs", "triples", "one"):
    k = n
elif kind == "onehalf":
    k = n // 2
elif kind == "mix":
    k = rng.randint(n // 2, n)
else:
    k = rng.randint(min(home, n), n)
if A[0] % 5 == 0:
    k = max(0, n - 1)
print(n, k)
print(*p[1:])
