# Args: seed rows. Prints INSERTs for many innings.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aarav", "Bhavna", "Chirag", "Dev", "Esha", "Farhan", "Gaurav", "Hina"]
rows = []
for i in range(1, n + 1):
    pick = rng.random()
    balls = "NULL" if pick < 0.08 else 0 if pick < 0.2 else rng.randint(1, 45)
    runs = 0 if rng.random() < 0.2 else rng.randint(1, 80)
    rows.append(f"({i}, '{rng.choice(names)}', {runs}, {balls})")
for i in range(0, len(rows), 200):
    print("INSERT INTO innings VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
