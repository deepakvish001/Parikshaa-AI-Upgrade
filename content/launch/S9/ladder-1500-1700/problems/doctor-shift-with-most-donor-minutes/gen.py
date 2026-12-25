import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
items = []
T = 1
if kind == "small":
    for _ in range(n):
        x = rng.randint(0, 20)
        items.append((x, x + rng.randint(1, 8)))
    T = rng.randint(1, 15)
elif kind == "short":
    for _ in range(n):
        x = rng.randint(0, 25)
        items.append((x, x + rng.randint(1, 4)))
    T = rng.randint(8, 30)
elif kind == "ends":
    for _ in range(n):
        y = rng.randint(10, 14)
        items.append((rng.randint(0, 9), y))
    for _ in range(n):
        items.append((rng.randint(16, 25), 30))
    n = 2 * n
    T = rng.randint(3, 14)
elif kind == "wide":
    for _ in range(n):
        x = rng.randint(0, big - 1)
        items.append((x, rng.randint(x + 1, big)))
    T = rng.randint(1, big)
elif kind == "full":
    items = [(0, big)] * n
    T = big
elif kind == "tiny":
    items = [(2 * i, 2 * i + 1) for i in range(n)]
    T = big
elif kind == "right":
    for _ in range(n):
        items.append((rng.randint(0, 100), rng.randint(big // 2, big // 2 + 100)))
    T = big // 4
else:
    for _ in range(n):
        x = rng.randint(0, 10**6)
        items.append((x, x + rng.randint(1, 1000)))
    T = rng.randint(1000, 100000)
rng.shuffle(items)
print(n, T)
for x, y in items:
    print(x, y)
