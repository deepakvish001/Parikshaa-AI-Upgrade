# Args: seed sims pings. Mostly sensible movement with bursts of jumps and unknown towers.
import datetime
import random
import sys

seed, sims, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
cities = ["Bengaluru", "Delhi", "Kolkata", "Mumbai", "Pune"]
start = datetime.datetime(2026, 3, 1)


def insert(table, rows):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")


insert("city_gap", ["('Bengaluru', 'Delhi', 150)", "('Bengaluru', 'Kolkata', 140)", "('Bengaluru', 'Mumbai', 90)",
                    "('Delhi', 'Kolkata', 130)", "('Delhi', 'Mumbai', 120)", "('Kolkata', 'Mumbai', 150)"])
rows = []
home = {}
when = {}
for i in range(1, n + 1):
    s = rng.randint(1, sims)
    if s not in home or rng.random() < 0.2:
        home[s] = rng.choice(cities)
    when[s] = when.get(s, start) + datetime.timedelta(minutes=rng.choice([0, 5, 30, 60, 119, 120, 150, 600]))
    city = "NULL" if rng.random() < 0.08 else f"'{home[s]}'"
    rows.append(f"({i}, 'SIM{s:03d}', {city}, '{when[s]:%Y-%m-%d %H:%M}')")
insert("pings", rows)
