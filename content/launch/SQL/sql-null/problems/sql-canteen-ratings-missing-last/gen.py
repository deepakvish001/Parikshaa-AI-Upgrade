import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    rating = "NULL" if rng.random() < 0.2 else str(rng.choice([1.5, 2.0, 2.5, 3.0, 3.5, 3.9, 4.0, 4.1, 4.5, 5.0]))
    rows.append(f"({i}, 'Dish{rng.randint(1, 40)}', {rng.choice([10, 20, 30, 40, 50])}, {rating})")
for k in range(0, len(rows), 250):
    print("INSERT INTO dishes VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
