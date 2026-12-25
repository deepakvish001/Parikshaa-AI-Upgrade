import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
items = []
if kind == "small":
    for _ in range(n):
        x = rng.randint(0, 10)
        items.append((x, x + rng.randint(1, 6)))
elif kind == "chain":
    step = rng.randint(1, 3) if n < 100 else 20000
    for i in range(n):
        items.append((i * step, (i + 1) * step))
elif kind == "nested":
    for i in range(n):
        items.append((i, 3 * n - i))
elif kind == "same":
    items = [(5, big)] * n
elif kind == "two":
    half = n // 2
    for i in range(n):
        items.append((0, 10) if i < half else (20, 30))
    items.append((0, big))
    n += 1
elif kind == "wide":
    for _ in range(n):
        x = rng.randint(0, big - 1)
        items.append((x, rng.randint(x + 1, big)))
else:
    for _ in range(n):
        x = rng.randint(0, 1000)
        items.append((x, big - rng.randint(0, 1000)))
rng.shuffle(items)
print(n)
for x, y in items:
    print(x, y)
