# Args: seed meters entries. Prints INSERTs: three months, corrections and failed uploads.
import random
import sys

seed, meters, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in rng.sample(range(1, n + 1), n):
    roll = rng.random()
    units = "NULL" if roll < 0.05 else str(-rng.randint(5, 40) if roll < 0.15 else rng.randint(0, 30))
    date = f"2026-{rng.randint(10, 12)}-{rng.randint(1, 28):02d}"
    rows.append(f"({i}, 'MT-{100 + rng.randint(1, meters)}', '{date}', {units})")
for i in range(0, len(rows), 250):
    print("INSERT INTO usage_log VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
