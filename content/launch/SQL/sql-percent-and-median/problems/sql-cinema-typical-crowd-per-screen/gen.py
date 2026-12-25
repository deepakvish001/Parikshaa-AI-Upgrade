# Args: seed screens max_shows. Prints screens and shows with unsorted seat counts and some NULLs.
import random
import sys

seed, n, most = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO screens VALUES " + ", ".join(f"({i}, 'Screen {i:03d}')" for i in range(1, n + 1)) + ";")
rows = []
for i in range(1, n + 1):
    for _ in range(rng.randint(0, most)):
        seats = "NULL" if rng.random() < 0.08 else str(rng.randint(0, 240))
        rows.append(f"({len(rows) + 1}, {i}, '2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}', {seats})")
for k in range(0, len(rows), 300):
    print("INSERT INTO shows VALUES " + ", ".join(rows[k:k + 300]) + ";")
