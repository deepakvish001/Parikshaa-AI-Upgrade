# Args: seed rows. Book copies with years around the range.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
table = "books"
titles = ["River Notes", "Kite Season", "Clay Lamps", "Night Train", "Salt Road", "Mango Year", "Blue Door"]
rows = [f"({i}, '{rng.choice(titles)}', {rng.randint(1998, 2022)})" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO " + table + " VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
