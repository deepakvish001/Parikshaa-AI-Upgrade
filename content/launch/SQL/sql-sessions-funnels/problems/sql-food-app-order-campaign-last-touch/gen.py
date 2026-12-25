# Args: seed users events. Prints INSERTs: bursts of activity with touches and orders, some gaps of exactly 30 minutes or 24 hours.
import datetime as dt
import random
import sys

seed, users, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
base = dt.datetime(2026, 2, 26)
clock = {u: base + dt.timedelta(minutes=rng.randrange(600)) for u in range(1, users + 1)}
rows = []
for i in range(1, n + 1):
    u = rng.randint(1, users)
    clock[u] += dt.timedelta(minutes=rng.choice([0, 1, 5, 12, 29, 30, 30, 31, 45, 200, 700, 1440, 1500]))
    kind = rng.choice(['touch', 'view', 'view', 'order'])
    camp = 'NULL'
    if kind == 'touch':
        camp = rng.choice(["'push'", "'email'", "'ads'", "'sms'", 'NULL'])
    rows.append(f"({i}, {u}, '{clock[u]:%Y-%m-%d %H:%M:%S}', '{kind}', {camp})")
for i in range(0, len(rows), 250):
    print("INSERT INTO app_events VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
