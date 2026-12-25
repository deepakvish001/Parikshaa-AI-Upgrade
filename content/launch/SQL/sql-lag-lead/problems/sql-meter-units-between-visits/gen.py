# Args: seed meters rows. Prints INSERTs: monthly-ish visits, some locked houses, some late typing.
import random
import sys

seed, meters, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = [f"MT-{1000 + k}" for k in range(meters)]
dial = {m: rng.randint(0, 5000) for m in names}
rows = []
for i in range(1, n + 1):
    m = rng.choice(names)
    dial[m] += rng.randint(0, 40)
    if rng.random() < 0.01:
        dial[m] = rng.randint(0, 50)  # replaced meter
    late = rng.randint(1, 60) if rng.random() < 0.05 else 0
    t = max(i - late, 1) * 1000 // n  # day number, rising with the entry number
    date = f"{2024 + t // 360}-{t // 30 % 12 + 1:02d}-{t % 28 + 1:02d}"
    kwh = "NULL" if rng.random() < 0.08 else str(dial[m])
    rows.append(f"({i}, '{m}', '{date}', {kwh})")
for i in range(0, len(rows), 250):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
