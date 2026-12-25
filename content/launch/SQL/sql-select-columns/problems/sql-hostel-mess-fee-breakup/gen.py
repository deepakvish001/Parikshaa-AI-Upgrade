# Args: seed rows. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    rows.append(f"({i}, {rng.choice([0, 10, 12, 15, 18, 20, 24, 25, 29, 30])}, {rng.choice([60, 72, 75, 90, 91, 100, 120])})")
print("INSERT INTO mess_bills VALUES\n" + ",\n".join(rows) + ";")
