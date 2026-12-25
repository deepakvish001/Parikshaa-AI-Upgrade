import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
items = ["idli", "dosa", "poha", "chai", "vada", "upma", "roti", "dal", "rice", "curd"]
names = ["asha", "bilal", "chitra", "dev", "esha", "farhan", "gita", "hari", "isha", "jai", "kavya", "lalit"]
if q > 100:
    names = names + [a + b for a in names for b in ("kumar", "bai")]
    items = items + [a + "fry" for a in items]
p = rng.randint(1, len(items) * 2)
if kind == "empty":
    p = 0
prices = []
for _ in range(p):
    c = 0 if kind == "free" and rng.randint(1, 2) == 1 else rng.randint(1, 1000 if q > 100 else 9)
    prices.append((rng.choice(items), c))
print(p, q)
for it, c in prices:
    print(it, c)
for _ in range(q):
    print(rng.choice(names), rng.choice(items), 20 if kind == "big" else rng.randint(1, 5))
