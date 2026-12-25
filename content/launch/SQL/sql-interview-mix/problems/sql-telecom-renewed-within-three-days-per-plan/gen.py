# Args: seed. Prints a few hundred subscribers with chains of recharges, early and late ones included.
import random
import sys
from datetime import date, timedelta

rng = random.Random(int(sys.stdin.readline().split()[0]))
plans = ["basic", "max", "plus"]
rows, rid = [], 0
for sub in range(1, 401):
    day = date(2026, 1, 1) + timedelta(days=rng.randint(0, 120))
    plan = rng.choice(plans)
    keen = rng.random()
    while day <= date(2026, 6, 30):
        length = rng.choice([14, 28, 28, 56])
        end = day + timedelta(days=length - 1)
        rid += 1
        rows.append("(%d,%d,'%s','%s','%s')" % (rid, sub, plan, day, end))
        if rng.random() < 0.08:
            break
        gap = rng.choice([-2, 0, 1, 1, 2, 3]) if rng.random() < 0.6 + keen * 0.4 else rng.choice([4, 5, 20])
        day = end + timedelta(days=gap)
        if rng.random() < 0.15:
            plan = rng.choice(plans)
for i in range(0, len(rows), 250):
    print("INSERT INTO recharges VALUES " + ",".join(rows[i:i + 250]) + ";")
