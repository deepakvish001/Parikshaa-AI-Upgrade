# Args: seed. Prints 200 SKUs and a few thousand movements; some SKUs have none, some only one side.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
ids = ["SK-%03d" % i for i in range(1, 201)]
print("INSERT INTO skus VALUES " + ",".join("('%s','Item %s',%d)" % (s, s[3:], rng.choice([0, 25, 100, 300])) for s in ids) + ";")

def moves(table, pool, n, hi):
    rows = []
    for i in range(1, n + 1):
        qty = "NULL" if rng.random() < 0.03 else str(rng.randint(0, hi))
        rows.append("(%d,'%s',%s)" % (i, rng.choice(pool), qty))
    for i in range(0, len(rows), 250):
        print("INSERT INTO %s VALUES " % table + ",".join(rows[i:i + 250]) + ";")

moves("inward", ids[:180], 2000, 60)
moves("outward", ids[20:190], 1800, 55)
