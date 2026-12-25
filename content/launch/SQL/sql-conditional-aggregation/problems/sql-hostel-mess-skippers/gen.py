# Args: seed students rows. Prints INSERTs for a mess register around November 2026.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 10, 25)
dates = [(start + datetime.timedelta(d)).isoformat() for d in range(42)] + ["2025-11-10", "2025-11-11"]
meals = ["breakfast", "lunch", "dinner"]
keys = [(100 + i, d, meal) for i in range(n) for d in dates for meal in meals]
habit = {100 + i: rng.choice([0.2, 0.45, 0.65]) for i in range(n)}
rows = []
for j, (roll, d, meal) in enumerate(rng.sample(keys, min(m, len(keys))), 1):
    if rng.random() < habit[roll]:
        status = "'skipped'"
    else:
        status = rng.choice(["'ate'", "'ate'", "'ate'", "'leave'", "NULL"])
    rows.append(f"({j}, {roll}, '{d}', '{meal}', {status})")
for i in range(0, len(rows), 250):
    print("INSERT INTO mess_log VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
