# Args: seed rows. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(n):
    top = rng.choice([3, 7, 10, 25, 30, 40, 80, 150, 300])
    rows.append(f"('S{i % 90}', {rng.randint(0, top)}, {top})")
print("INSERT INTO marks VALUES\n" + ",\n".join(rows) + ";")
