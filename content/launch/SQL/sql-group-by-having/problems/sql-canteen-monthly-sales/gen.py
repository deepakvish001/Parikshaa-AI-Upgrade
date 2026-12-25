# Args: seed orders.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2025, 11, 1)
rows = []
for i in range(1, n + 1):
    day = start + datetime.timedelta(days=rng.randrange(520))
    amount = "NULL" if rng.random() < 0.08 else str(rng.randrange(10, 300, 5))
    rows.append(f"({i}, '{day.isoformat()}', {amount})")
for i in range(0, len(rows), 250):
    print("INSERT INTO orders VALUES " + ", ".join(rows[i:i + 250]) + ";")
