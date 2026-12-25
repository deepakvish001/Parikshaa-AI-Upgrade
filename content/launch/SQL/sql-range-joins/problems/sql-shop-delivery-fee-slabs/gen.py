# Args: seed zones orders.
import random
import sys

seed, z, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
zones = [f"Zone {k}" for k in range(1, z + 1)]
slabs = []
for zone in zones:
    low = 0
    for step in range(rng.randint(2, 5)):
        high = low + rng.choice([200, 300, 500])
        slabs.append((zone, low, high, rng.randint(0, 9) * 10))
        low = high + (100 if rng.random() < 0.15 else 0)
    if rng.random() < 0.7:
        slabs.append((zone, low, "NULL", 0))
ids = rng.sample(range(1, 500), len(slabs))
slab_rows = [f"({i}, '{a}', {b}, {c}, {d})" for i, (a, b, c, d) in zip(ids, slabs)]
orders, items = [], []
for o in range(1, m + 1):
    status = "cancelled" if rng.random() < 0.12 else "placed"
    orders.append(f"({o}, '{rng.choice(zones)}', '{status}')")
    for _ in range(rng.choice([0, 1, 1, 2, 3, 4])):
        items.append(f"({len(items) + 1}, {o}, {rng.choice([0, 50, 100, 100, 150, 250])}, {rng.randint(1, 4)})")
for table, rows in (("fee_slabs", slab_rows), ("orders", orders), ("order_items", items)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
