# Args: seed meters top. Prints INSERTs: three months of readings with many equal unit values.
import random
import sys

seed, meters, top = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = [f"('MT{m:04d}', 'Consumer {m}')" for m in range(1, meters + 1)]
print("INSERT INTO meters VALUES\n" + ",\n".join(rows) + ";")
rows = []
i = 0
for month in ("2026-09", "2026-10", "2026-11"):
    for m in range(1, meters + 1):
        i += 1
        units = "NULL" if rng.random() < 0.05 else str(rng.randint(0, top) + (40 if month == "2026-09" else 0))
        rows.append(f"({i}, 'MT{m:04d}', '{month}', {units})")
for i in range(0, len(rows), 250):
    print("INSERT INTO bills VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
