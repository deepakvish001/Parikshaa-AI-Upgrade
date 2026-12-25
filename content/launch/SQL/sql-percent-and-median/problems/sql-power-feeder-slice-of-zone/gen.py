# Args: seed zones feeders. Prints feeders and November (and neighbouring) supply entries.
import random
import sys

seed, zones, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
feeders = [(i, f"Feeder {i:04d}", f"Zone {rng.randrange(zones):02d}") for i in range(1, n + 1)]
print("INSERT INTO feeders VALUES " + ", ".join(f"({i}, '{f}', '{z}')" for i, f, z in feeders) + ";")
rows = []
for i, _, _ in feeders:
    size = rng.choice([1, 1, 1, 2, 6])
    for _ in range(rng.randint(0, 4)):
        day = rng.choice(["2026-10-31", "2026-12-01"] + [f"2026-11-{d:02d}" for d in range(1, 31)])
        units = "NULL" if rng.random() < 0.05 else str(rng.randint(0, 900) * size)
        rows.append(f"({len(rows) + 1}, {i}, '{day}', {units})")
for k in range(0, len(rows), 300):
    print("INSERT INTO supply VALUES " + ", ".join(rows[k:k + 300]) + ";")
