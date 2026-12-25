# Args: seed cinemas shows top. Prints INSERTs: shows with repeating ticket counts and cancellations.
import random
import sys

seed, cinemas, n, top = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
films = ["Monsoon Mail", "The Last Ferry", "Chai Break", "Red Kite", "Night Shift"]
rows = []
for i in range(1, n + 1):
    tickets = "NULL" if rng.random() < 0.08 else str(rng.randint(0, top))
    rows.append(f"({i}, 'Screen House {rng.randint(1, cinemas)}', '{rng.choice(films)}', {tickets})")
for i in range(0, len(rows), 250):
    print("INSERT INTO shows VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
