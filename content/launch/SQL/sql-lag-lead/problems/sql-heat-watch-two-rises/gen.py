# Args: seed stations rows. Prints INSERTs: a noisy walk per station in half degrees, with sensor failures.
import datetime
import random
import sys

seed, stations, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for s in range(stations):
    temp = 70  # in half degrees
    day = datetime.date(2020, 1, 1)
    for _ in range(n // stations):
        day += datetime.timedelta(days=2 if rng.random() < 0.03 else 1)
        temp = min(96, max(40, temp + rng.choice([-2, -1, 0, 0, 1, 2])))
        value = "NULL" if rng.random() < 0.05 else str(temp / 2)
        rows.append(f"('Station {s + 1:02d}', '{day}', {value})")
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO weather VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
