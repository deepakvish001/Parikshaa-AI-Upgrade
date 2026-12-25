# Args: seed towers outages. Prints INSERTs: mostly short outages with a few very long ones, some never closed.
import datetime
import random
import sys

seed, towers, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2026, 10, 1)
print("INSERT INTO towers VALUES\n" + ",\n".join(f"('TW-{k:03d}', 'City {k % 7}')" for k in range(1, towers + 1)) + ";")
rows = []
ids = list(range(1, n + 1))
rng.shuffle(ids)
for i in ids:
    start = first + datetime.timedelta(minutes=5 * rng.randrange(12 * 24 * 30))
    length = rng.randint(100, 400) if rng.random() < 0.05 else rng.randint(1, 12)
    end = f"'{start + datetime.timedelta(minutes=5 * length):%Y-%m-%d %H:%M}'"
    if rng.random() < 0.04:
        end = "NULL"
    rows.append(f"({i}, 'TW-{rng.randrange(1, max(2, towers - 2)):03d}', '{start:%Y-%m-%d %H:%M}', {end})")
for k in range(0, len(rows), 300):
    print("INSERT INTO outages VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
