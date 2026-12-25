# Args: seed products orders.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
cities = ["Pune", "Delhi", "Kochi", "Patna", "Jaipur"]
prices = []
for p in range(1, n + 1):
    for c in cities:
        if rng.random() < 0.7:
            prices.append(f"({p}, '{c}', {rng.randint(1, 40) * 5})")
orders = []
items = []
for o in range(1, m + 1):
    city = "NULL" if rng.random() < 0.08 else f"'{rng.choice(cities)}'"
    orders.append(f"({o}, {city})")
    for _ in range(rng.choice([0, 1, 2, 2, 3])):
        items.append(f"({len(items) + 1}, {o}, {rng.randint(1, n)}, {rng.randint(1, 5)})")
for table, rows in (("city_prices", prices), ("orders", orders), ("order_items", items)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
