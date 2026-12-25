import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, kind = A[1], A[2]
big = r > 20
top = 100 if big else 5
words = ["idli", "dosa", "veg", "egg", "Mon", "Tue", "0", "1", "25", "no", "yes", "00"]
print(r)
base = rng.randint(2, top)
if big:
    base = rng.randint(60, 100)
for i in range(r):
    if kind == "even":
        k = base
    elif kind == "lastshort":
        k = 2 if i == r - 1 else base
    else:
        k = rng.randint(2, max(2, base))
    cells = []
    for _ in range(k):
        x = rng.randint(1, 10)
        if kind == "empty" and x <= 6:
            cells.append("")
        elif kind == "zero" and x <= 6:
            cells.append("0")
        elif x == 1 and kind != "even":
            cells.append("")
        else:
            cells.append(rng.choice(words))
    print(",".join(cells))
