# Args: seed stations max_days. Prints stations and daily gusts (some NULL, some stations very short).
import datetime
import random
import sys

seed, n, most = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO stations VALUES " + ", ".join(f"({i}, 'Station {i:03d}')" for i in range(1, n + 1)) + ";")
rows = []
for i in range(1, n + 1):
    top = rng.randint(30, 120)
    for d in range(rng.randint(0, most)):
        day = datetime.date(2026, 1, 1) + datetime.timedelta(days=d)
        gust = "NULL" if rng.random() < 0.07 else str(rng.randint(0, top))
        rows.append(f"({i}, '{day.isoformat()}', {gust})")
for k in range(0, len(rows), 300):
    print("INSERT INTO gusts VALUES " + ", ".join(rows[k:k + 300]) + ";")
