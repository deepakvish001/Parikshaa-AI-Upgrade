# Args: seed rows. Prints INSERTs for a month of meter readings.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    roll = rng.random()
    units = "NULL" if roll < 0.15 else 0 if roll < 0.25 else rng.randint(1, 180)
    rows.append(f"({i}, {1000 + i}, {units})")
for i in range(0, n, 250):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
