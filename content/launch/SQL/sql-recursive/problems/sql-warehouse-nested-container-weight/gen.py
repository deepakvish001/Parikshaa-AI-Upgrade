# Args: seed containers. A forest with deep branches, empty boxes, repeated lines and unweighed goods.
import random, sys
seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
boxes = []
for k, c in enumerate(ids):
    parent = 'NULL' if k < n // 40 + 1 else ids[rng.randint(max(0, k - 25), k - 1)]
    boxes.append(f"({c}, 'Box {rng.randint(1, 80)}', {parent}, {rng.randint(100, 2000)})")
lines = []
for i in range(1, int(n * 1.5) + 1):
    w = 'NULL' if rng.random() < 0.07 else rng.randint(5, 900)
    lines.append(f"({i}, {rng.choice(ids)}, 'SKU-{rng.randint(1, 40)}', {rng.randint(0, 20)}, {w})")
for name, rows in (('containers', boxes), ('contents', lines)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
