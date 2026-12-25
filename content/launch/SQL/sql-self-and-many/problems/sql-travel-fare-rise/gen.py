# Args: seed packages years. Prints fare rows with gaps, repeats and NULLs.
import random
import sys

seed, packages, years = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for p in range(1, packages + 1):
    for y in range(2027 - years, 2027):
        if rng.random() < 0.25:
            continue
        price = "NULL" if rng.random() < 0.08 else rng.choice([8000, 8500, 9000, 9500, 12000])
        rows.append(f"('P{p:04d}', {y}, {price})")
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO fares VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
