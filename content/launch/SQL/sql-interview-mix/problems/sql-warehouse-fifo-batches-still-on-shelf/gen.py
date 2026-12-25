# Args: seed. Prints many batches per SKU, several received on the same day, and partial shipments.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
inward, outward, bid, oid = [], [], 0, 0
ids = list(range(1, 3001))
rng.shuffle(ids)
for s in range(1, 121):
    sku = "SKU-%03d" % s
    total = 0
    for _ in range(rng.randint(1, 25)):
        qty = rng.choice([0, 5, 10, 10, 20, 50])
        total += qty
        inward.append("(%d,'%s','2026-%02d-%02d',%d)" % (ids[bid], sku, rng.randint(1, 4), rng.choice([1, 15]), qty))
        bid += 1
    share = rng.choice([0, 0.3, 0.5, 0.7, 1.0, 1.1])
    left = int(total * share)
    while left > 0:
        q = min(left, rng.randint(1, 40))
        left -= q
        oid += 1
        outward.append("(%d,'%s','2026-05-%02d',%d)" % (oid, sku, rng.randint(1, 28), q))
for name, rows in (("inward", inward), ("outward", outward)):
    for i in range(0, len(rows), 250):
        print("INSERT INTO %s VALUES " % name + ",".join(rows[i:i + 250]) + ";")
