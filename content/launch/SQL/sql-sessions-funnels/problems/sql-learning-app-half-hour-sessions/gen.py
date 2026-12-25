# Args: seed users bursts. Prints INSERTs: bursts of app events per user with gaps around 30 minutes.
import datetime
import random
import sys

seed, users, bursts = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 6, 1)
rows = []
for u in range(1, users + 1):
    at = first + datetime.timedelta(minutes=rng.randint(0, 2000))
    for _ in range(bursts):
        at += datetime.timedelta(seconds=rng.choice([0, 45, 600, 1500, 1799, 1800, 1801, 2400, 7200, 50000]))
        shown = "NULL" if rng.random() < 0.04 else f"'{at:%Y-%m-%d %H:%M:%S}'"
        rows.append(f"'user{u:03d}', {shown}")
rng.shuffle(rows)
lines = [f"({i}, {r})" for i, r in enumerate(rows, 1)]
for i in range(0, len(lines), 300):
    print("INSERT INTO app_events VALUES\n" + ",\n".join(lines[i:i + 300]) + ";")
