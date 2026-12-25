# Args: seed items. Prints INSERTs for a big menu.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    roll = rng.random()
    if roll < 0.08:
        price = "NULL"
    elif roll < 0.3:
        price = str(rng.choice([0, 29, 30, 31, 79, 80, 81]))
    else:
        price = str(rng.randint(5, 200))
    rows.append(f"({i}, 'Item {i % 40}', {price})")
for i in range(0, len(rows), 250):
    print("INSERT INTO menu VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
