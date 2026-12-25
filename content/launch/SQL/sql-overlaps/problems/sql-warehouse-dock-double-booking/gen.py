# Args: seed docks bookings. Prints INSERTs: random slots on a few docks over two weeks, some pending or cancelled.
import datetime
import random
import sys

seed, docks, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2026, 11, 1)
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = []
for i in ids:
    start = first + datetime.timedelta(days=rng.randrange(14), minutes=15 * rng.randrange(96))
    end = start + datetime.timedelta(minutes=15 * rng.randint(1, 10))
    status = rng.choice(["'confirmed'", "'confirmed'", "'completed'", "'cancelled'", "NULL"])
    rows.append(f"({i}, 'D{rng.randrange(1, docks + 1):02d}', 'TRK-{rng.randrange(200)}', '{start:%Y-%m-%d %H:%M}', '{end:%Y-%m-%d %H:%M}', {status})")
for k in range(0, len(rows), 300):
    print("INSERT INTO bookings VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
