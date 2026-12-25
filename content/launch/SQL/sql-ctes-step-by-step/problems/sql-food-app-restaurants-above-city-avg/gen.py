# Args: seed. Prints restaurants in a few cities and a few thousand orders with uneven volumes.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
cities = ["Pune", "Indore", "Mysuru", "Kochi", "Jaipur", "Surat"]
rests = [(i, "Kitchen %03d" % i, rng.choice(cities)) for i in range(1, 121)]
print("INSERT INTO restaurants VALUES " + ",".join("(%d,'%s','%s')" % r for r in rests) + ";")
level = {r[0]: rng.randint(100, 900) for r in rests}
weight = [rng.choice([1, 1, 2, 3, 20]) for _ in rests[:-5]]
rows = []
for i in range(1, 5001):
    rid = rng.choices(range(1, 116), weights=weight)[0]
    amt = "NULL" if rng.random() < 0.03 else str(max(0, level[rid] + rng.randint(-80, 80)))
    status = "cancelled" if rng.random() < 0.12 else "delivered"
    rows.append("(%d,%d,%s,'%s')" % (i, rid, amt, status))
for i in range(0, len(rows), 250):
    print("INSERT INTO orders VALUES " + ",".join(rows[i:i + 250]) + ";")
