# Args: seed legs cities. Rides spread over a month end, on a quarter-hour grid.
import datetime as dt
import random
import sys

seed, n, cities = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = [f"Town {c}" for c in "ABCDEFGHIJ"[:cities]]
base = dt.datetime(2026, 4, 29)
rows = []
for i in range(1, n + 1):
    a, b = rng.sample(names, 2)
    dep = base + dt.timedelta(minutes=15 * rng.randrange(0, 96 * 4))
    arr = dep + dt.timedelta(minutes=15 * rng.randint(2, 30))
    arr_sql = "NULL" if rng.random() < 0.06 else f"'{arr:%Y-%m-%d %H:%M}'"
    rows.append(f"({i}, '{a}', '{b}', '{dep:%Y-%m-%d %H:%M}', {arr_sql})")
for i in range(0, len(rows), 200):
    print("INSERT INTO legs VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
