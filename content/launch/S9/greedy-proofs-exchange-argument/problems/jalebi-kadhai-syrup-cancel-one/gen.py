import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
BIG = 10**9
rows = []
for i in range(n):
    if kind == "small":
        rows.append((rng.randint(1, 7), rng.randint(1, 7)))
    elif kind == "tiny":
        rows.append((rng.randint(1, 3), rng.randint(1, 3)))
    elif kind == "equal":
        rows.append((5, 5))
    elif kind == "frying":
        s = rng.randint(1, 5)
        rows.append((rng.randint(s + 1, 12), s))
    elif kind == "soaking":
        f = rng.randint(1, 5)
        rows.append((f, rng.randint(f, 12)))
    elif kind == "max":
        rows.append((BIG - rng.randint(0, 3), BIG - rng.randint(0, 3)))
    elif kind == "block":
        rows.append((1, 10**6 + rng.randint(0, 9)) if i else (BIG, 1))
    elif kind == "tail":
        rows.append((rng.randint(1, 100), rng.randint(1, 100)) if i else (1, BIG))
    else:
        rows.append((rng.randint(1, BIG), rng.randint(1, BIG)))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
