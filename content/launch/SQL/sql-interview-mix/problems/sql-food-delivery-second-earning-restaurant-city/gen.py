# Args: seed. Prints restaurants in many cities with round bill amounts, so totals often tie.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
cities = ["City %02d" % i for i in range(1, 41)]
rests = [(i, "Kitchen %03d" % i, cities[i % len(cities)]) for i in range(1, 201)]
rests.append((201, "Lone Kitchen", "Solo Nagar"))
print("INSERT INTO restaurants VALUES " + ",".join("(%d,'%s','%s')" % r for r in rests) + ";")
rows = []
for i in range(1, 3001):
    rid = rng.randint(1, 190)
    status = rng.choices(["delivered", "cancelled", "refunded"], weights=[7, 2, 1])[0]
    rows.append("(%d,%d,%d,'%s')" % (i, rid, rng.choice([100, 200]), status))
for i in range(0, len(rows), 250):
    print("INSERT INTO orders VALUES " + ",".join(rows[i:i + 250]) + ";")
