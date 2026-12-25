# Args: seed towers days. Prints INSERTs: daily call counts per sector, with bad spells, silent days and lost counters.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2027, 11, 1)
towers = [(f"T{k:03d}", rng.randint(2, 5), rng.randint(1, 3)) for k in range(1, n + 1)]
print("INSERT INTO towers VALUES\n" + ",\n".join(f"('{t}', {lim})" for t, lim, _ in towers) + ";")
rows = []
for t, lim, sectors in towers:
    bad = False
    for d in range(days):
        if rng.random() < (0.3 if bad else 0.15):
            bad = not bad
        if rng.random() < 0.04:
            continue
        day = (first + datetime.timedelta(days=d)).isoformat()
        for s in range(1, sectors + 1):
            calls = rng.choice([0, 100, 200, 400]) if rng.random() < 0.3 else rng.randint(20, 500)
            rate = (lim + rng.random() * 3) / 100 if bad else rng.random() * lim / 90
            dropped = "NULL" if rng.random() < 0.03 else str(min(calls, round(calls * rate)))
            rows.append(f"('{t}', {s}, '{day}', {calls}, {dropped})")
for i in range(0, len(rows), 300):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
