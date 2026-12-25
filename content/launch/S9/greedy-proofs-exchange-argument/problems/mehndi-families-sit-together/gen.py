import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, fams, top, kind = A[1], A[2], A[3], A[4]
fams = min(fams, n)
rows = []
if kind == "random":
    for _ in range(n):
        rows.append((rng.randint(1, fams), rng.randint(1, top), rng.randint(1, top)))
elif kind == "big":
    # one huge quick family against many single guests
    for i in range(n):
        if i < n // 2:
            rows.append((1, 1, rng.randint(1, 3)))
        else:
            rows.append((2 + rng.randrange(max(1, fams - 1)) if n > 2 else 2, rng.randint(1, top), rng.randint(1, top)))
elif kind == "mixed":
    # every family has one very eager guest and some slow calm ones
    for i in range(n):
        g = 1 + i % fams
        if i < fams:
            rows.append((g, 1, top))
        else:
            rows.append((g, top, rng.randint(1, 2 + g % 5)))
elif kind == "same":
    for _ in range(n):
        rows.append((rng.randint(1, fams), top, top))
elif kind == "own":
    for i in range(n):
        rows.append((i + 1, rng.randint(1, top), rng.randint(1, top)))
rng.shuffle(rows)
print(n)
for row in rows:
    print(*row)
