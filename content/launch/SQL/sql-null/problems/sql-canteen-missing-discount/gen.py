# Args: seed rows. Prints INSERTs for a busy counter.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
items = ["Veg thali", "Samosa plate", "Masala dosa", "Cold coffee", "Paneer roll", "Poha"]
rows = []
for i in range(1, n + 1):
    price = rng.choice([30, 45, 50, 55, 60, 70, 90, 120])
    discount = rng.choice(["NULL", "NULL", "0", "5", "10", str(price - 50), str(price)])
    if discount.startswith("-"):
        discount = "NULL"
    rows.append(f"({i}, '{rng.choice(items)}', {price}, {discount})")
for i in range(0, len(rows), 200):
    print("INSERT INTO orders VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
