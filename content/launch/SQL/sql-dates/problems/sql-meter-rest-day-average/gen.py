# Args: seed meters days. Prints daily readings (some unread) and a holiday list with doubled dates.
import datetime
import random
import sys

seed, meters, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 9, 1)
rows = []
for m in range(1, meters + 1):
    for d in range(days):
        if rng.random() < 0.08:
            continue
        units = "NULL" if rng.random() < 0.04 else rng.randint(0, 30)
        rows.append(f"('MTR-{m:03d}', '{first + datetime.timedelta(days=d)}', {units})")
for i in range(0, len(rows), 400):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
hols = []
for d in rng.sample(range(days), days // 12):
    day = first + datetime.timedelta(days=d)
    for k in range(1 + (rng.random() < 0.4)):
        hols.append(f"('{day}', 'Occasion {k + 1}')")
print("INSERT INTO holidays VALUES\n" + ",\n".join(hols) + ";")
