# Args: seed accounts today. Prints accounts opened over many years, with extra leap-day openings.
import datetime
import random
import sys

parts = sys.stdin.readline().split()
seed, count, today = int(parts[0]), int(parts[1]), parts[2]
rng = random.Random(seed)
print(f"INSERT INTO run_day VALUES ('{today}');")
first = datetime.date(2008, 1, 1)
span = (datetime.date.fromisoformat(today) - first).days + 20
rows = []
for n in range(1, count + 1):
    roll = rng.random()
    if roll < 0.04:
        opened = "NULL"
    elif roll < 0.1:
        opened = f"'{rng.choice([2012, 2016, 2020, 2024])}-02-29'"
    else:
        opened = f"'{first + datetime.timedelta(days=rng.randrange(span))}'"
    rows.append(f"({n}, 'Holder {rng.randint(1, 500):03d}', {opened})")
print("INSERT INTO accounts VALUES\n" + ",\n".join(rows) + ";")
