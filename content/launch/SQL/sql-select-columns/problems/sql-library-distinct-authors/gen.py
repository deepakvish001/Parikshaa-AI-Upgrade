# Args: seed copies authors. Prints a big library with many repeats.
import random

seed, n, k = map(int, input().split())
rng = random.Random(seed)
rows = [f"({i + 1}, 'Book {rng.randint(1, 90)}', 'Author {rng.randint(1, k)}', 'S{rng.randint(1, 6)}')" for i in range(n)]
for i in range(0, n, 200):
    print("INSERT INTO books VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
