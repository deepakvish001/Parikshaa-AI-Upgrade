# Args: seed rows. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
items = [("Samosa", 15), ("Tea", 10), ("Coffee", 20), ("Masala Dosa", 45), ("Idli", 30), ("Veg Roll", 35), ("Lassi", 25)]
rows = []
for i in range(1, n + 1):
    item, price = rng.choice(items)
    rows.append(f"({i}, '{item}', {rng.choice([-2, -1, 0, 1, 1, 2, 2, 3, 4, 10])}, {price})")
print("INSERT INTO bill_lines VALUES\n" + ",\n".join(rows) + ";")
