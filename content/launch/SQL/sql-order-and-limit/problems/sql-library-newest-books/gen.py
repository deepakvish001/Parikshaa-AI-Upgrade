# Args: seed rows. Prints INSERTs.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["River", "Night", "Kite", "Salt", "Clay", "Glass", "Paper", "Stone", "Monsoon", "Lantern"]
base = datetime.date(2019, 1, 1)
days = rng.sample(range(2900), n)
rows = []
for i, d in enumerate(days, 1):
    rows.append(f"({i}, '{rng.choice(words)} {rng.choice(words)}', {rng.randint(1960, 2024)}, '{base + datetime.timedelta(days=d)}')")
print("INSERT INTO books VALUES\n" + ",\n".join(rows) + ";")
