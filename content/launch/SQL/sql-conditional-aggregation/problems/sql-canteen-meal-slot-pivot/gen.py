# Args: seed days orders. Prints INSERTs for many canteen orders.
import datetime
import random
import sys

seed, days, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2028, 2, 1)
dates = [(start + datetime.timedelta(d)).isoformat() for d in range(days)]
cancelled_days = set(rng.sample(dates, max(1, days // 15)))
rows = []
for j in range(1, m + 1):
    date = rng.choice(dates)
    slot = rng.choice(["breakfast", "lunch", "snacks", "dinner"])
    amount = "NULL" if rng.random() < 0.1 else rng.choice([20, 35, 50, rng.randint(10, 300)])
    status = "cancelled" if date in cancelled_days or rng.random() < 0.15 else "paid"
    rows.append(f"({j}, '{date}', '{slot}', {amount}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO orders VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
