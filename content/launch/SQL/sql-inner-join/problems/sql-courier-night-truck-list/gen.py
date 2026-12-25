# Args: seed parcels. Hubs share cities and names; some parcels have no destination yet.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
cities = ["Pune", "Nagpur", "Indore", "Surat", "Kochi"]
names = ["Central", "Station Road", "Ring Road", "Market Yard", "Airport"]
hubs = [(i, rng.choice(names), rng.choice(cities)) for i in range(1, 26)]
print("INSERT INTO hubs VALUES\n" + ",\n".join(f"({i}, '{a}', '{c}')" for i, a, c in hubs) + ";")
rows = []
for k in range(1, n + 1):
    to = "NULL" if rng.random() < 0.08 else rng.randint(1, 25)
    w = rng.choice([999, 1000, 1001, rng.randint(50, 5000), rng.randint(50, 5000)])
    rows.append(f"({k}, {rng.randint(1, 25)}, {to}, {w})")
for i in range(0, len(rows), 250):
    print("INSERT INTO parcels VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
