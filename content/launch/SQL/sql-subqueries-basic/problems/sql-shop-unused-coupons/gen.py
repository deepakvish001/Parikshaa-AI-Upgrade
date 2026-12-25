# Args: seed coupons orders.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
codes = [f"SAVE{k:03d}" for k in range(1, n + 1)]
coupons = [f"('{c}', {rng.choice([5, 10, 15, 20, 25])})" for c in rng.sample(codes, n)]
used = rng.sample(codes, n * 2 // 3)
orders = []
for o in range(1, m + 1):
    code = "NULL" if rng.random() < 0.4 else f"'{rng.choice(used)}'"
    status = "cancelled" if rng.random() < 0.25 else "paid"
    orders.append(f"({o}, {code}, '{status}')")
for table, rows in (("coupons", coupons), ("orders", orders)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
