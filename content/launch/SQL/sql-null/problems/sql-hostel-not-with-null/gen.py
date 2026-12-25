# Args: seed rows. Prints INSERTs with gaps and values around both limits.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Bela", "Charu", "Divya", "Esha", "Farida", "Geeta", "Hema"]
fees = ["NULL", "NULL", -200, 0, 300, 499, 500, 501, 900]
warns = ["NULL", "NULL", 0, 1, 2, 3, 4]
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = [f"({i}, '{rng.choice(names)}', {rng.choice(fees)}, {rng.choice(warns)})" for i in ids]
for i in range(0, len(rows), 200):
    print("INSERT INTO residents VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
