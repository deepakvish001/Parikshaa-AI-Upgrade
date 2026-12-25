# Args: seed stations rows. Prints INSERTs: days are skipped and some readings failed.
import datetime
import random
import sys

seed, stations, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 1, 1)
rows = []
for k in range(1, stations + 1):
    for offset in sorted(rng.sample(range(365), n // stations)):
        temp = "NULL" if rng.random() < 0.12 else str(rng.randint(-5, 46))
        rows.append(f"('Station {k:02d}', '{start + datetime.timedelta(offset)}', {temp})")
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
