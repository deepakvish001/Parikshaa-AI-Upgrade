# Args: seed students.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aarav", "Diya", "Kabir", "Meher", "Sara", "Veer", "Tia", "Om", "Pia", "Riya"]
rows = []
for i in range(1, n + 1):
    sec = rng.choice(["'A'", "'B'", "'C'", "'D'", "NULL"])
    rows.append(f"({i}, '{rng.choice(names)}', {rng.randint(1, 12)}, {sec})")
for i in range(0, len(rows), 250):
    print("INSERT INTO students VALUES " + ", ".join(rows[i:i + 250]) + ";")
