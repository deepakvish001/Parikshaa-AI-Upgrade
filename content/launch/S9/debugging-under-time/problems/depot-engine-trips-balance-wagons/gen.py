import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind in ("path", "pathends"):
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "binary":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    par = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
label = list(range(1, n + 1))
rng.shuffle(label)
extra = [0] * n
if kind == "pathends":
    for i in range(n // 2):
        extra[i] = 10000
        extra[n - 1 - i] = -10000
else:
    top = rng.choice([3, 10, 10000])
    for i in range(n - 1):
        extra[i] = rng.randint(-top, top)
    total = sum(extra)
    for i in range(n):
        step = max(-10000 - extra[i], min(10000 - extra[i], -total))
        extra[i] += step
        total += step
placed = [0] * n
for i in range(n):
    placed[label[i] - 1] = extra[i]
rows = []
for i, p in enumerate(par):
    u, v = label[p - 1], label[i + 1]
    if rng.random() < 0.5:
        u, v = v, u
    rows.append((u, v, 10000 if kind == "pathends" else rng.randint(1, 9 if n < 50 else 10000)))
rng.shuffle(rows)
print(n, k)
print(*placed)
for row in rows:
    print(*row)
