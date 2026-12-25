# Args: seed layers width orders. Prints INSERTs: a layered bill of materials with shared parts.
import random
import sys

seed, layers, width, orders = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 20 * layers * width), layers * width)
grid = [ids[k * width:(k + 1) * width] for k in range(layers)]
print("INSERT INTO parts VALUES\n" + ",\n".join(f"({p}, 'Part {p}')" for p in ids) + ";")
rows = []
for k in range(layers - 1):
    below = [p for layer in grid[k + 1:k + 3] for p in layer]
    for p in grid[k]:
        if k and rng.random() < 0.08:
            continue
        for c in rng.sample(below, rng.randint(1, 3)):
            rows.append(f"({p}, {c}, {rng.randint(1, 4)})")
for i in range(0, len(rows), 300):
    print("INSERT INTO bom VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
out = []
for i in range(1, orders + 1):
    p = rng.choice(grid[0] + grid[1]) if rng.random() < 0.95 else rng.choice(grid[-1])
    out.append(f"({i}, {p}, {rng.choice([0, 1, 1, 2, 3, 5])})")
print("INSERT INTO build_orders VALUES\n" + ",\n".join(out) + ";")
