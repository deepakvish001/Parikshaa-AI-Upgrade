# Args: seed orders offers.
import datetime
import random
import sys

seed, m, k = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
base = datetime.date(2028, 2, 1)
cats = ["Books", "Toys", "Shoes", "Kitchen", "Garden"]
offers = []
for i in range(1, k + 1):
    a = rng.randint(0, 55)
    end = "NULL" if rng.random() < 0.1 else f"'{base + datetime.timedelta(a + rng.randint(0, 12))}'"
    offers.append(f"({i}, '{rng.choice(cats[:4])}', '{base + datetime.timedelta(a)}', {end}, {rng.choice([5, 10, 10, 15, 20, 30])})")
orders, lines = [], []
for o in range(1, m + 1):
    orders.append(f"({o}, '{base + datetime.timedelta(rng.randint(0, 60))}')")
    for _ in range(rng.choice([1, 1, 2, 3, 4])):
        lines.append(f"({len(lines) + 1}, {o}, '{rng.choice(cats)}', {rng.randint(1, 30) * 100})")
for table, rows in (("offers", offers), ("orders", orders), ("order_lines", lines)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
