# Args: seed books. Prints INSERTs; few titles, so many copies.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
titles = [f"Book {i:03d}" for i in range(max(3, n // 6))]
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = [f"({ids[i]}, '{rng.choice(titles)}')" for i in range(n)]
for i in range(0, len(rows), 250):
    print("INSERT INTO books VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
