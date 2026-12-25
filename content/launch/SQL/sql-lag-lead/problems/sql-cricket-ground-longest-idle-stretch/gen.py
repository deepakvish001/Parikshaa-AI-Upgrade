# Args: seed grounds season_days matches_per_ground. Prints INSERTs for season, grounds, matches.
import datetime
import random
import sys

seed, n, days, per = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2027, 1, 15)
last = first + datetime.timedelta(days=days - 1)
print(f"INSERT INTO season VALUES ('{first}', '{last}');")
names = [f"Ground {k:03d}" for k in range(1, n + 1)]
print("INSERT INTO grounds VALUES\n" + ",\n".join(f"('{g}', 'City {k % 9}')" for k, g in enumerate(names)) + ";")
rows = []
for g in names:
    for _ in range(rng.randint(0, per)):
        day = first + datetime.timedelta(days=rng.randint(-10, days + 9))
        rows.append(f"({len(rows) + 1}, '{g}', '{day}')")
for i in range(0, len(rows), 300):
    print("INSERT INTO matches VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
