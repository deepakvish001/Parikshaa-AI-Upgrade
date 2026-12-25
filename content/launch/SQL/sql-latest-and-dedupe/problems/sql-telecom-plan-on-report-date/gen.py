# Args: seed subscribers records. Prints INSERTs with many same-date and cancel rows.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 9, 1)


def batch(table, rows):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")


print("INSERT INTO report VALUES ('2026-10-20');")
batch("subscribers", [f"({k}, 'User {k}')" for k in range(1, n + 1)])
rows = []
for r in range(1, m + 1):
    day = first + datetime.timedelta(days=rng.randrange(75))
    if rng.random() < 0.2:
        rest = "'cancel', NULL"
    else:
        rest = f"'set', '{rng.choice(['Basic 199', 'Plus 299', 'Max 499'])}'"
    rows.append(f"({r}, {rng.randint(1, n)}, '{day.isoformat()}', {rest})")
batch("plan_records", rows)
