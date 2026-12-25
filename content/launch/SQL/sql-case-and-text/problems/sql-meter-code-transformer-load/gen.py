# Args: seed rows. Prints INSERTs for meters with town-transformer-serial codes of varying widths.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
towns = ["PUNE", "AGRA", "NASHIK", "UDAIPUR", "GOA", "KOTA"]
trs = ["T1", "T2", "T7", "T12", "T104"]
rows = []
for i in range(1, n + 1):
    code = f"{rng.choice(towns)}-{rng.choice(trs)}-{i}"
    units = "NULL" if rng.random() < 0.08 else str(rng.randint(0, 900))
    rows.append(f"('{code}', {units})")
for i in range(0, len(rows), 250):
    print("INSERT INTO meters VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
