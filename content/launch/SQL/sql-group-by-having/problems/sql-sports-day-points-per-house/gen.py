# Args: seed rows. Prints INSERTs for a very long sports day.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
houses = ["Ganga", "Yamuna", "Kaveri", "Narmada", "Godavari", "Krishna"]
events = ["100m", "200m", "Relay", "Long jump", "Shot put", "Sack race"]
rows = []
for i in range(1, n + 1):
    points = "NULL" if rng.random() < 0.1 else rng.choice([-2, 0, 0, 1, 2, 3, 5])
    rows.append(f"({i}, '{rng.choice(events)}', '{rng.choice(houses)}', {points})")
for i in range(0, n, 250):
    print("INSERT INTO results VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
