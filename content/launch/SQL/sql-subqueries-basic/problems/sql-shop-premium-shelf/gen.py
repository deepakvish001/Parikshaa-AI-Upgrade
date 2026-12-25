# Args: seed products.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Lamp", "Mug", "Chair", "Bottle", "Clock", "Bag", "Fan", "Speaker"]
rows = []
for p in rng.sample(range(1, 10 * n), n):
    listed = 0 if rng.random() < 0.2 else 1
    roll = rng.random()
    if roll < 0.12:
        price = "NULL"
    elif listed == 0:
        price = rng.randint(100, 400) * 50
    else:
        price = rng.choice([0, 99, 499, 999]) if roll < 0.3 else rng.randint(1, 100) * 25
    rows.append(f"({p}, '{rng.choice(words)} {rng.randint(1, 30)}', {price}, {listed})")
for i in range(0, len(rows), 250):
    print("INSERT INTO products VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
