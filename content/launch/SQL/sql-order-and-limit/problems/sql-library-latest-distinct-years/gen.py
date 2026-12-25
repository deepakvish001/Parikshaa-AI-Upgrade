# Args: seed count first_year last_year. Prints INSERTs for many books.
import random
import sys

seed, n, first, last = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
years = rng.sample(range(first, last + 1), (last - first) // 2)
ids = rng.sample(range(1, n * 4), n)
rows = [f"({i}, 'Book {i}', {rng.choice(years)})" for i in ids]
print("INSERT INTO books VALUES\n" + ",\n".join(rows) + ";")
