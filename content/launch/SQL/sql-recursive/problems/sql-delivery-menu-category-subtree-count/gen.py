# Args: seed categories items. Prints INSERTs: a deep category tree with scattered ids, and dishes.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
rows = []
for k, cid in enumerate(ids):
    if k < 4:
        parent = "NULL"
    else:
        parent = str(ids[rng.randrange(max(0, k - 12), k)])
    rows.append(f"({cid}, 'Section {rng.randrange(n // 2)}', {parent})")
rng.shuffle(rows)
print("INSERT INTO categories VALUES\n" + ",\n".join(rows) + ";")
rows = []
for i in range(1, m + 1):
    cat = "NULL" if rng.random() < 0.03 else str(rng.choice(ids))
    avail = 0 if rng.random() < 0.15 else 1
    rows.append(f"({i}, 'Dish {rng.randrange(m // 2)}', {cat}, {rng.randint(20, 600)}, {avail})")
for i in range(0, len(rows), 300):
    print("INSERT INTO items VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
