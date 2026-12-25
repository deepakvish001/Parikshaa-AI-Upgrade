# Args: seed players injuries. Prints a report date and injury spells, some overlapping, some still open.
import datetime
import random
import sys

seed, players, injuries = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 6, 1)
as_of = datetime.date(2028, 3, 15)
print(f"INSERT INTO report VALUES ('{as_of}');")
rows = []
for i in range(1, injuries + 1):
    start = first + datetime.timedelta(days=rng.randrange(0, 660))
    length = rng.randint(1, 100) if rng.random() < 0.2 else rng.randint(1, 20)
    back = "NULL" if rng.random() < 0.04 else f"'{start + datetime.timedelta(days=length)}'"
    rows.append(f"({i}, 'Player {rng.randint(1, players):02d}', '{start}', {back})")
print("INSERT INTO injuries VALUES\n" + ",\n".join(rows) + ";")
