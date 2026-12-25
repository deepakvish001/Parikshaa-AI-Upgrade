# Args: seed days shows. Prints one festival window and random shows around it, with quiet days.
import datetime
import random
import sys

seed, days, shows = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 10, 20)
last = first + datetime.timedelta(days=days - 1)
print(f"INSERT INTO festival VALUES ('Long Season', '{first}', '{last}');")
# Some days never get a show; the first and last days are among them.
open_days = [d for d in range(-5, days + 5) if 0 < d < days - 1 and rng.random() < 0.8 or d < 0 or d >= days]
rows = []
for i in range(1, shows + 1):
    day = first + datetime.timedelta(days=rng.choice(open_days))
    tickets = "NULL" if rng.random() < 0.05 else rng.randint(0, 220)
    rows.append(f"({i}, '{day}', {tickets}, {int(rng.random() < 0.15)})")
print("INSERT INTO shows VALUES\n" + ",\n".join(rows) + ";")
