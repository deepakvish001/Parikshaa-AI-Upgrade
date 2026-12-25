# Args: seed count. Prints INSERTs for many snacks.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    price = rng.randint(7, 60)
    grams = price * rng.randint(2, 5) + rng.randint(0, price - 1)
    rows.append(f"({i}, 'Snack {rng.randint(100, 999)}-{i}', {price}, {grams})")
print("INSERT INTO snacks VALUES\n" + ",\n".join(rows) + ";")
