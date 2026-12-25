import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
ids = list(range(1, n + 1))
rng.shuffle(ids)
p = [0] * (n + 1)
i = 0
while i < n:
    if kind in ("one", "onehole"):
        s = n
    elif kind == "fixed":
        s = 1
    elif kind == "pairs":
        s = 2
    else:
        s = rng.randint(1, n if n <= 30 else 20)
    block = ids[i:i + s]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % len(block)]
    i += len(block)
holes = {"full": 0, "onehole": 1, "twoholes": 2, "one": 0}.get(kind)
if kind == "allzero":
    holes = n
if holes is None:
    holes = rng.randint(0, min(n, 6) if n <= 30 else n)
if kind == "pairs":
    holes = A[0] % 2
for x in rng.sample(range(1, n + 1), min(holes, n)):
    p[x] = 0
if n <= 30:
    holes_now = p[1:].count(0)
    if holes_now > 6:
        missing = [v for v in range(1, n + 1) if v not in p]
        for x in [x for x in range(1, n + 1) if p[x] == 0][6:]:
            p[x] = missing.pop()
    ms = [rng.randint(0, n + 3) for _ in range(q)]
else:
    ms = [rng.choice([rng.randint(0, n), rng.randint(0, 10**9), 10**9, 10**9 - 1, n - 1, n]) for _ in range(q)]
print(n, q)
print(*p[1:])
print(*ms)
