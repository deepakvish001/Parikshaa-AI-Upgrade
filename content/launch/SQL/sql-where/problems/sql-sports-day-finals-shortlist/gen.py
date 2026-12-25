# Args: seed count. Prints INSERTs for the heats.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aman", "Banu", "Chetan", "Dev", "Ela", "Fahad", "Gauri", "Hari"]
houses = ["Red", "Blue", "Green", "Yellow", "Black"]
events = ["100m", "200m", "Long Jump", "Shot Put", "400m"]
rows = []
for i in rng.sample(range(1, n * 3), n):
    rows.append(f"({i}, '{rng.choice(names)}', '{rng.choice(houses)}', '{rng.choice(events)}', {rng.randint(1, 5)}, {rng.choice([0, 55, 79, 80, 81, 99])})")
for i in range(0, len(rows), 250):
    print("INSERT INTO heats VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
