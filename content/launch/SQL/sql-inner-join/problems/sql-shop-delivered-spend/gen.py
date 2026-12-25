# Args: seed customers orders.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Ravi", "Meena", "Farid", "Gita", "Harsh", "Ila", "Jai", "Kavya", "Om"]
print("INSERT INTO customers VALUES\n" + ",\n".join(f"({i}, '{rng.choice(names)}')" for i in range(1, n + 1)) + ";")
orders = []
items = []
for o in range(1, m + 1):
    day = "NULL" if rng.random() < 0.25 else f"'2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}'"
    orders.append(f"({o}, {rng.randint(1, n)}, {day})")
    for _ in range(rng.choice([0, 1, 1, 2, 3])):
        items.append(f"({len(items) + 1}, {o}, {rng.randint(1, 4)}, {rng.randint(1, 30) * 20})")
for table, rows in (("orders", orders), ("order_items", items)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
