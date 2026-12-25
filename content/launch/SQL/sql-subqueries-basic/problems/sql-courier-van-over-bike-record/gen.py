# Args: seed parcels. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    vehicle = rng.choice(["bike", "van", "van", "truck"])
    top = {"bike": 120, "van": 300, "truck": 900}[vehicle]
    weight = "NULL" if rng.random() < 0.08 else str(rng.randint(1, top) * 100)
    if i == 1:
        vehicle, weight = "bike", "500"
    if i in (2, 3):
        vehicle, weight = ("bike" if i == 2 else "van"), "12000"
    rows.append(f"({i}, '{vehicle}', {weight})")
for i in range(0, len(rows), 250):
    print("INSERT INTO parcels VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
