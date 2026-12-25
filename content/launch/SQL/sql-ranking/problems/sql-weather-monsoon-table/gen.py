# Args: seed districts stations readings. Prints INSERTs: daily rain from May to October, some stations silent.
import random
import sys

seed, districts, stations, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = [f"('WS{s:03d}', 'Station {s}', 'District {rng.randint(1, districts)}')" for s in range(1, stations + 1)]
print("INSERT INTO stations VALUES\n" + ",\n".join(rows) + ";")
days = [f"2026-{m:02d}-{d:02d}" for m in range(5, 11) for d in range(1, 31)]
slots = [(s, day) for s in range(1, stations - 1) for day in days]
rows = []
for s, day in rng.sample(slots, n):
    mm = "NULL" if rng.random() < 0.05 else str(rng.choice([0, 0, 0, 5, 10, 20, 40]))
    rows.append(f"('WS{s:03d}', '{day}', {mm})")
for i in range(0, len(rows), 250):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
