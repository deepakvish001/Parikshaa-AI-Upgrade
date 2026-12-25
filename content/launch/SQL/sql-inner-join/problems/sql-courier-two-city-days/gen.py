# Args: seed riders attempts. Attempts cluster around midnight and a few cities; some have no address.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Nitin", "Ojas", "Pooja", "Qasim", "Rekha", "Sunil", "Tanvi", "Uday"]
cities = ["Thane", "Mumbai", "Navi Mumbai", "Kalyan"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("riders", [f"({i}, '{rng.choice(names)}')" for i in range(1, n + 1)])
put("addresses", [f"({i}, '{cities[i % 4]}')" for i in range(1, 81)])
home = {i: rng.randint(0, 3) for i in range(1, n + 1)}
rows = []
for k in range(1, m + 1):
    rider = rng.randint(1, n)
    if rng.random() < 0.8:
        address = rng.randrange(home[rider] or 4, 81, 4)
    else:
        address = rng.randint(1, 80)
    if rng.random() < 0.05:
        address = "NULL"
    clock = rng.choice(["00:00", "09:15", "13:40", "18:05", "23:59"])
    status = "delivered" if rng.random() < 0.75 else "failed"
    rows.append(f"({k}, {rider}, {address}, '2026-08-{rng.randint(1, 20):02d} {clock}', '{status}')")
put("attempts", rows)
