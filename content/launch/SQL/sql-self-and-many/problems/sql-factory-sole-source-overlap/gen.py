# Args: seed products parts.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
sups = list(range(101, 101 + m // 3))
products = [f"({p}, 'Model {p}')" for p in range(1, n + 1)]
bom = []
for p in range(1, n + 1):
    for part in rng.sample(range(1, m + 1), rng.randint(0, 6)):
        for _ in range(rng.choice([1, 1, 1, 2])):
            bom.append(f"({len(bom) + 1}, {p}, {part}, {rng.randint(1, 8)})")
offers = []
for part in range(1, m + 1):
    for s in rng.sample(sups, rng.choice([0, 1, 1, 1, 2, 2, 3])):
        for _ in range(rng.choice([1, 1, 1, 2])):
            ended = f"'2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}'" if rng.random() < 0.2 else "NULL"
            offers.append(f"({len(offers) + 1}, {part}, {s}, {ended})")
for table, rows in (("products", products), ("bom", bom), ("offers", offers)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
