# Args: seed items. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = [f"({ids[i]}, 'Item{i:05d}', {rng.randint(5, 120)})" for i in range(n)]
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO items VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
