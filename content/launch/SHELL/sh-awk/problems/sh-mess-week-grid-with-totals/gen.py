import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

e, kind = A[1], A[2]
big = e > 100
dn = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
dn = dn + [x + "two" for x in dn]
it = ["idli", "dosa", "poha", "dal", "dalfry", "rice", "roti", "kheer", "chai", "curd", "upma", "vada"]
if big:
    it = it + [a + b for a in it for b in ("masala", "plain")]
days = rng.sample(dn, rng.randint(2, 14 if big else 4))
items = rng.sample(it, rng.randint(2, len(it) if big else 4))
extra = [x for x in it if x not in items][:2]
listed = items + extra
rng.shuffle(listed)
print(len(listed), e)
for x in listed:
    print(x, rng.choice([0, 500]) if kind == "money" else rng.randint(0, 500 if big else 20))
for _ in range(e):
    if kind == "cancel":
        v = rng.choice([-2, 2])
    elif kind == "zero":
        v = rng.choice([0, 0, 3])
    else:
        v = rng.randint(-50, 100) if big else rng.randint(-3, 6)
    print(rng.choice(days), rng.choice(items), v)
