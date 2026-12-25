# Args: seed customers report_date. Prints INSERTs: orders with guests, cancellations and quick repeats.
import datetime
import random
import sys

seed, n, report = sys.stdin.readline().split()
rng = random.Random(int(seed))
first = datetime.datetime(2027, 10, 1)
rows = []
for c in range(1, int(n) + 1):
    at = first + datetime.timedelta(days=rng.randint(0, 200), seconds=rng.randint(0, 86399))
    for _ in range(rng.randint(1, 5)):
        who = "NULL" if rng.random() < 0.05 else str(c)
        status = "cancelled" if rng.random() < 0.15 else "delivered"
        rows.append(f"{who}, '{at:%Y-%m-%d %H:%M:%S}', '{status}'")
        at += datetime.timedelta(days=rng.choice([0, 1, 3, 6, 7, 8, 20, 45]))
rng.shuffle(rows)
lines = [f"({i}, {r})" for i, r in enumerate(rows, 1)]
print(f"INSERT INTO report_run VALUES ('{report}');")
for i in range(0, len(lines), 300):
    print("INSERT INTO food_orders VALUES\n" + ",\n".join(lines[i:i + 300]) + ";")
