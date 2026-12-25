# Args: seed suppliers orders.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
parts = ["COIL", "FRAME", "SPRING", "ROTOR"]
day = lambda k: datetime.date(2026, 1, 1) + datetime.timedelta(days=k)
contracts, borders = [], []
for s in range(1, n + 1):
    for p in rng.sample(parts, rng.randint(0, 3)):
        start = rng.randrange(0, 120)
        periods = rng.randint(1, 4)
        for i in range(periods):
            end = start + rng.randint(20, 150)
            open_ = i == periods - 1 and rng.random() < 0.5
            to = "NULL" if open_ else f"'{day(end)}'"
            contracts.append(f"({len(contracts) + 1}, {s}, '{p}', {rng.randint(0, 60) * 5}, '{day(start)}', {to})")
            borders.append((s, p, start))
            borders.append((s, p, end))
            start = end + rng.choice([1, 1, 1, 15])
orders = []
for o in range(1, m + 1):
    if borders and rng.random() < 0.25:
        s, p, k = rng.choice(borders)
    else:
        s, p, k = rng.randint(1, n), rng.choice(parts), rng.randrange(0, 600)
    orders.append(f"({o}, {s}, '{p}', '{day(k)}', {rng.randint(1, 50)})")
for table, rows in (("contracts", contracts), ("purchase_orders", orders)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
