# Args: seed users events. Prints INSERTs: random view, cart and pay events over a few days, some by guests.
import datetime
import random
import sys

seed, users, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 2, 26, 18, 0, 0)
rows = []
for i in range(1, n + 1):
    u = "NULL" if rng.random() < 0.05 else f"'u{rng.randint(1, users):03d}'"
    r = f"'Kitchen {rng.randint(1, 3)}'"
    t = rng.choices(["view", "cart", "pay"], [5, 3, 2])[0]
    at = first + datetime.timedelta(days=rng.randint(0, 3), minutes=rng.randint(0, 479))
    rows.append(f"({i}, {u}, {r}, '{t}', '{at:%Y-%m-%d %H:%M:%S}')")
for i in range(0, len(rows), 300):
    print("INSERT INTO events VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
