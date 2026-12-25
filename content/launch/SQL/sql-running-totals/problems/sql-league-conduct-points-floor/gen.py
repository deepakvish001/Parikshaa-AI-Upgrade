# Args: seed players entries. Prints INSERTs: conduct entries over 3 seasons, with double headers and pending reports.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
i = 0
for p in range(1, n + 1):
    for season in (2025, 2026, 2027):
        day = datetime.date(season, 1, 5)
        for _ in range(rng.randint(0, m)):
            day += datetime.timedelta(days=rng.choice([0, 3, 7]))
            i += 1
            ch = "NULL" if rng.random() < 0.05 else str(rng.choice([-3, -2, -1, -1, -1, 2, 3, 5]))
            rows.append(f"({i}, 'Player {p:02d}', {season}, '{day.isoformat()}', {ch})")
rng.shuffle(rows)
for k in range(0, len(rows), 300):
    print("INSERT INTO conduct_log VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
