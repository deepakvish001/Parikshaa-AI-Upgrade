# Args: seed rows. A long menu with every category and price.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
table = "menu"
items = ["Samosa", "Lassi", "Chai", "Poha", "Vada", "Thali", "Jalebi", "Juice"]
rows = [f"({i}, '{rng.choice(items)}', '{rng.choice(['snack', 'drink', 'meal', 'sweet'])}', {rng.choice([0, 10, 20, 29, 30, 31, 45, 80])}, {rng.randint(0, 1)})" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO " + table + " VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
