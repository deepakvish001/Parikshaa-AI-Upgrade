# Args: seed riders deliveries. Some riders are inactive, idle, or only busy on other days.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Ajay", "Babita", "Chetan", "Divya", "Ehsan", "Falguni", "Girish", "Heena"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("riders", [f"({i}, '{rng.choice(names)}', {0 if rng.random() < 0.15 else 1})" for i in range(1, n + 1)])
busy = [i for i in range(1, n + 1) if i % 9]
rows = []
for k in range(1, m + 1):
    rider = rng.choice(busy)
    days = ["2026-02-27", "2026-03-01"] if rider % 7 == 0 else ["2026-02-27", "2026-02-28", "2026-02-28", "2026-03-01"]
    status = rng.choice(["delivered", "delivered", "delivered", "failed", "returned"])
    cash = "NULL" if rng.random() < 0.35 else rng.choice([0, 149, 250, 499, 1200])
    rows.append(f"({k}, {rider}, '{rng.choice(days)}', '{status}', {cash})")
put("deliveries", rows)
