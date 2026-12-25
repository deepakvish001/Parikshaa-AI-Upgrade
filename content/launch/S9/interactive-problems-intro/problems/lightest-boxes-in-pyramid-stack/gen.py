import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    n = rng.randint(1, 7)
elif kind.startswith("small"):
    n = rng.randint(8, 40)
else:
    n = 70000
w = [0] * (n + 1)
for i in range(2, n + 1):
    side = i % 2
    if "spine" in kind:
        step = 1 if side == 0 else 10**6
    elif "right" in kind:
        step = 1 if side == 1 else 10**6
    elif "level" in kind:
        step = i - i // 2
    else:
        step = rng.randint(1, 1000)
    w[i] = w[i // 2] + step
order = sorted(range(1, n + 1), key=lambda i: (w[i], rng.random()))
gap = 10**9 // (n + 1)
value = [0] * (n + 1)
for rank, box in enumerate(order, 1):
    value[box] = rank * gap
if kind.endswith("one"):
    k = 1
elif kind.endswith("all"):
    k = n
elif kind.endswith("half"):
    k = max(1, n // 2)
else:
    k = rng.randint(1, n)
if n > 1000 and "spine" in kind and kind.endswith("few"):
    k = 16
if n > 1000 and kind.endswith("few") and "spine" not in kind:
    k = 100
print(n, k)
print(*value[1:])
