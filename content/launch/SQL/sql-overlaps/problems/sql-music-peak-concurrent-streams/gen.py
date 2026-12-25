# Args: seed users streams days. Prints INSERTs: evening-heavy streams on a 30-second grid, with skips and missing plans.
import datetime
import random
import sys

seed, users, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
plans = ["'free'", "'premium'", "'family'", "NULL"]
print("INSERT INTO users VALUES\n" + ",\n".join(f"({k}, {rng.choice(plans)})" for k in range(1, users + 1)) + ";")
first = datetime.datetime(2026, 11, 1)
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = []
for i in ids:
    day = first + datetime.timedelta(days=rng.randrange(days))
    start = rng.randrange(18 * 120, 23 * 120) if rng.random() < 0.7 else rng.randrange(0, 2880)
    length = 0 if rng.random() < 0.05 else rng.randint(1, 20)
    s = day + datetime.timedelta(seconds=30 * start)
    e = day + datetime.timedelta(seconds=30 * min(start + length, 2880))
    rows.append(f"({i}, {rng.randrange(1, users + 1)}, '{s:%Y-%m-%d %H:%M:%S}', '{e:%Y-%m-%d %H:%M:%S}')")
for k in range(0, len(rows), 300):
    print("INSERT INTO streams VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
