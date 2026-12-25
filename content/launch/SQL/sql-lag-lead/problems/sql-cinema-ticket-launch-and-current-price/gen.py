# Args: seed films entries. Prints INSERTs for price_log.
import datetime
import random
import sys

seed, films, entries = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for f in range(1, films + 1):
    day = datetime.date(2025, 1, 1) + datetime.timedelta(days=rng.randint(0, 200))
    for _ in range(rng.randint(1, entries)):
        price = "NULL" if rng.random() < 0.06 else str(rng.randrange(80, 401, 10))
        rows.append(f"('Film {f:03d}', '{day.isoformat()}', {price})")
        day += datetime.timedelta(days=rng.randint(1, 15))
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO price_log VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
