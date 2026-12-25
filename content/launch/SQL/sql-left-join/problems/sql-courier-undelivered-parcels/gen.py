# Args: seed parcels unreadable(0/1). Parcels have 0 to 4 scans; some deliveries have no receiver name.
import random
import sys

seed, n, unreadable = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
cities = ["Jaipur", "Ajmer", "Kota", "Udaipur"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("parcels", [
    f"({i}, '{rng.choice(cities)}', '2026-{rng.randint(9, 11):02d}-{rng.randint(1, 28):02d}', {1 if rng.random() < 0.1 else 0})"
    for i in range(1, n + 1)])
rows = []
for i in range(1, n + 1):
    kinds = []
    if rng.random() < 0.85:
        kinds = ["pickup"] + ["failed"] * rng.choice([0, 0, 1, 2])
        if rng.random() < 0.75:
            kinds.append("delivered")
    for kind in kinds:
        who = "NULL"
        if kind == "delivered" and rng.random() < 0.7:
            who = rng.choice(["'self'", "'guard'", "'neighbour'"])
        parcel = "NULL" if unreadable and rng.random() < 0.02 else i
        rows.append(f"({len(rows) + 1}, {parcel}, '{kind}', {who})")
put("scans", rows)
