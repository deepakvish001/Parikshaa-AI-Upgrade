# Args: seed hotels. Prints INSERTs: few cities, round prices and ratings so that ties are common, some unrated.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    city = rng.choice(["Agra", "Bikaner", "Coorg", "Dharamshala"])
    price = rng.randrange(10, 60) * 100
    rating = "NULL" if rng.random() < 0.12 else str(min(50, max(10, price // 130 + rng.randint(-8, 8))) / 10)
    rows.append(f"({i}, '{city}', {price}, {rating})")
print("INSERT INTO hotels VALUES\n" + ",\n".join(rows) + ";")
