import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
ids = list(range(1, n + 1))
rng.shuffle(ids)
p = [0] * (n + 1)
i = 0
step = 0
while i < n:
    if kind == "one":
        s = n
    elif kind == "fixed":
        s = 1
    elif kind == "pairs":
        s = 2
    elif kind == "stairs":
        step += 1
        s = step
    elif kind == "tiny":
        s = 1 if step % 40 else 2
        step += 1
    elif kind == "highly":
        s = 12 if n - i >= 12 else 1
    else:
        s = rng.randint(1, n)
    block = ids[i:i + s]
    for j, x in enumerate(block):
        p[x] = block[(j + 1) % len(block)]
    i += len(block)
ks = []
for _ in range(q):
    if n <= 30:
        ks.append(rng.choice([rng.randint(1, 60), 12, n, rng.randint(1, 6)]))
    else:
        ks.append(rng.choice([rng.randint(1, 10**12), 10**12, 720720 * rng.randint(1, 10**6), rng.randint(2**31, 10**12)]))
print(n, q)
print(*p[1:])
print(*ks)
