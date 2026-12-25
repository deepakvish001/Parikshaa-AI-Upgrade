# Args: seed products rows. Prints INSERTs with rescans, returns, empty bins and several rows a day.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 9, 1)
rows = []
for i in range(1, m + 1):
    day = first + datetime.timedelta(days=rng.randrange(40))
    value = rng.choice(["'A1'", "'A1'", "'B2'", "'B2'", "'C3'", "NULL"])
    rows.append(f"({i}, 'SKU-{rng.randint(1, n):03d}', '{day.isoformat()}', {value})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO bin_log VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
