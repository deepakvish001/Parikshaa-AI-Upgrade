# Args: seed learners days. Prints INSERTs: several plans per learner with overlaps, open ends and future start dates.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 1, 1)
day = lambda k: (first + datetime.timedelta(days=k)).isoformat()
report = days - 20
learners, subs = [], []
sid = 0
for k in range(1, n + 1):
    joined = rng.randrange(0, days)
    learners.append(f"({k}, '{day(joined)}')")
    for _ in range(rng.choice([0, 1, 2, 3, 4, 6])):
        sid += 1
        start = joined + rng.randrange(0, 200)
        length = rng.choice([7, 30, 30, 30, 90])
        end = "NULL" if rng.random() < 0.08 else f"'{day(start + length - 1)}'"
        subs.append(f"({sid}, {k}, '{day(start)}', {end})")
for name, data in (("learners", learners), ("subscriptions", subs)):
    for i in range(0, len(data), 300):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(data[i:i + 300]) + ";")
print(f"INSERT INTO report VALUES ('{day(report)}');")
