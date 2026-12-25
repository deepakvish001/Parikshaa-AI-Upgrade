# Args: seed count. Prints INSERTs for a library catalogue.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Data", "DATA", "Database", "Metadata", "Date", "Networks", "Logic", "Design", "Intro to", "Big", "Notes"]
rows = []
for i in rng.sample(range(1, n * 3), n):
    title = " ".join(rng.choice(words) for _ in range(rng.randint(1, 3)))
    code = rng.choice(["CS", "CS", "CS", "EC", "IT"]) + "-" + "".join(rng.choice("0123456789") for _ in range(rng.choice([1, 2, 2, 2, 3])))
    rows.append(f"({i}, '{title}', '{code}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO books VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
