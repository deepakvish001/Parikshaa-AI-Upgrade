# Args: seed learners days. Prints INSERTs: several study events a day per learner, stored in UTC.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 12, 20)
rows, eid = [], 0
for k in range(1, n + 1):
    habit = 0.5 + rng.random() * 0.49
    for d in range(days):
        if rng.random() > habit:
            continue
        for _ in range(rng.randint(1, 3)):
            eid += 1
            at = first + datetime.timedelta(days=d, hours=rng.randint(0, 23), minutes=rng.randint(0, 59))
            mins = "NULL" if rng.random() < 0.05 else str(rng.randint(1, 25))
            rows.append(f"({eid}, 'learner{k:03d}', '{at:%Y-%m-%d %H:%M:%S}', {mins})")
for i in range(0, len(rows), 300):
    print("INSERT INTO study_events VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
