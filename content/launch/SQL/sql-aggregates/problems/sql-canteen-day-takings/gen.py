import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    day = rng.choice(["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01"])
    fee = "NULL" if rng.random() < 0.6 else str(rng.choice([0, 5, 10]))
    rows.append(f"({i}, '{day}', {rng.randint(0, 250)}, {fee})")
for k in range(0, len(rows), 250):
    print("INSERT INTO bills VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
