# Args: seed students. Prints INSERTs for a very big test.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aman", "Bela", "Chand", "Diya", "Ekta", "Firoz", "Gagan", "Heer", "Ishan", "Juhi"]
rows = []
for i in range(1, n + 1):
    marks = "NULL" if rng.random() < 0.12 else rng.randint(7, 98)
    rows.append(f"({i}, '{rng.choice(names)}', {marks})")
for i in range(0, n, 250):
    print("INSERT INTO maths_test VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
