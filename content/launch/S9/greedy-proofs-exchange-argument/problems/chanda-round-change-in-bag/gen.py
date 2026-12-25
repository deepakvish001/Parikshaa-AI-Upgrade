import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
BIG = 10**9
for i in range(n):
    if kind == "small":
        a = rng.randint(0, 9)
        rows.append((a, rng.randint(-a, 7)))
    elif kind == "losses":
        a = rng.randint(1, 12)
        rows.append((a, -rng.randint(1, a)))
    elif kind == "gains":
        rows.append((rng.randint(0, 20), rng.randint(0, 6)))
    elif kind == "drain":
        rows.append((BIG - rng.randint(0, 5), -(BIG - rng.randint(5, 9))))
    elif kind == "fill":
        rows.append((rng.randint(0, 3), BIG - rng.randint(0, 3)) if i < n - 1 else (BIG, -BIG))
    elif kind == "stairs":
        rows.append((i * 9000, 9000) if i % 2 == 0 else (BIG - i, -i))
    elif kind == "zero":
        a = rng.randint(0, 5)
        rows.append((a, rng.choice([-a, 0])))
    else:
        a = rng.randint(0, BIG)
        rows.append((a, rng.randint(-a, BIG) if rng.random() < 0.5 else -rng.randint(0, a)))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
