# Args: seed stations days. Prints INSERTs: gauge readings with skipped days, double readings and unread gauges.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2027, 11, 20)
rows = []
i = 0
for s in range(1, n + 1):
    for d in range(days):
        if rng.random() < 0.35:
            continue
        day = (first + datetime.timedelta(days=d)).isoformat()
        for _ in range(2 if rng.random() < 0.2 else 1):
            i += 1
            mm = "NULL" if rng.random() < 0.05 else str(rng.choice([0, 0, rng.randint(1, 120)]))
            rows.append(f"({i}, 'Station {s:02d}', '{day}', {mm})")
rng.shuffle(rows)
for k in range(0, len(rows), 300):
    print("INSERT INTO gauge_log VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
