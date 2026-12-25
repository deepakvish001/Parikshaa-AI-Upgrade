# Args: seed count. Prints INSERTs for a long menu.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Tea", "Poha", "Maggi", "Dosa", "Puff", "Roll", "Rice", "Lassi"]
rows = [f"({i}, '{rng.choice(names)}', '{rng.choice(['veg', 'egg', 'non-veg'])}', {rng.choice([49, 50, 51, rng.randint(5, 120)])})" for i in range(1, n + 1)]
print("INSERT INTO menu VALUES\n" + ",\n".join(rows) + ";")
