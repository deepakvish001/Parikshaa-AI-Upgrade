import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
counters = ["north", "south", "tea", "juice", "snack", "meals", "sweet", "bakery"]
items = ["samosa", "chai", "lassi", "puff", "maggi", "thali", "jalebi", "coffee"]
if q > 100:
    counters = counters + [a + b for a in counters for b in ("one", "two")]
print(q)
for _ in range(q):
    if kind == "refunds":
        amt = -rng.randint(1, 1000 if q > 100 else 5)
    elif kind == "ties":
        amt = rng.choice([-1, 0, 5]) if q <= 100 else rng.choice([999, 1000])
    elif kind == "zeros":
        amt = rng.choice([0, 0, -3])
    else:
        amt = rng.randint(-1000, 1000) if q > 100 else rng.randint(-6, 9)
    print(rng.choice(counters), rng.choice(items), amt)
