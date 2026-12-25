# Args: seed stations days. Prints INSERTs for logbook with blank runs and skipped dates.
import datetime
import random
import sys

seed, stations, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for s in range(1, stations + 1):
    blank = rng.random() * 0.7
    for d in range(days):
        if rng.random() < 0.05:
            continue
        day = datetime.date(2025, 11, 1) + datetime.timedelta(days=d)
        temp = "NULL" if rng.random() < blank else str(rng.randint(-15, 25))
        rows.append(f"('Peak {s:03d}', '{day.isoformat()}', {temp})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO logbook VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
