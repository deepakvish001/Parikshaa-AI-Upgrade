# Args: seed houses. Prints INSERTs; small counts give many ties.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = [f"('House{i:04d}', {rng.randint(0, 4)}, {rng.randint(0, 4)}, {rng.randint(0, 4)})" for i in range(n)]
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO medals VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
