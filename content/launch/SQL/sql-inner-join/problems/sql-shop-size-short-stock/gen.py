# Args: seed products lines.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
sizes = ["S", "M", "L", "XL"]
rows = []
for p in range(1, n + 1):
    for s in sizes:
        if rng.random() < 0.85:
            stock = "NULL" if rng.random() < 0.08 else rng.randint(0, 6)
            rows.append(f"({p}, '{s}', {stock})")
print("INSERT INTO variants VALUES\n" + ",\n".join(rows) + ";")
rows = [f"({j}, {rng.randint(1, n)}, '{rng.choice(sizes)}', {rng.randint(1, 6)})" for j in range(1, m + 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO order_lines VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
