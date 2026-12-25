# Args: seed dishes. Prints a long menu; prices are multiples of 20.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
names = ["Chai", "Coffee", "Samosa", "Dosa", "Idli", "Poha", "Paratha", "Maggi", "Lassi", "Thali", "Roll", "Juice"]
rows = [f"({i + 1}, '{rng.choice(names)}', {20 * rng.randint(0, 40)})" for i in range(n)]
for i in range(0, n, 200):
    print("INSERT INTO menu VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
