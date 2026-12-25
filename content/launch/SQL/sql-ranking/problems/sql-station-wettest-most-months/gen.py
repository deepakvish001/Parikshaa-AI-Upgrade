# Args: seed stations days. Prints daily readings from 2024-10-01 with dry spells, lost readings and equal totals.
import datetime, random, sys
seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO stations VALUES " + ", ".join(f"({i}, 'Station {i:02d}')" for i in range(1, n + 1)) + ";")
first = datetime.date(2024, 10, 1)
rows = []
for d in range(days):
    day = first + datetime.timedelta(days=d)
    if day.day % 9 != 1:
        continue
    dry = day.month in (1, 2)
    for i in range(1, n + 1):
        if rng.random() < 0.1:
            continue
        mm = "NULL" if rng.random() < 0.05 else ("0" if dry else str(rng.choice([0, 10, 20, 30, 40])))
        rows.append(f"({len(rows) + 1}, {i}, '{day.isoformat()}', {mm})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
