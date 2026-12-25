# Args: seed products lines.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Kettle", "Mug", "Lamp", "Fan", "Bag", "Pen", "Desk", "Cable"]
prices = []
rows = []
for i in range(1, n + 1):
    price = None if rng.random() < 0.05 else rng.randint(2, 40) * 25
    prices.append(price)
    rows.append(f"({i}, '{rng.choice(words)} {i}', {'NULL' if price is None else price})")
print("INSERT INTO products VALUES\n" + ",\n".join(rows) + ";")
rows = []
for j in range(1, m + 1):
    k = rng.randrange(n)
    base = prices[k] or 300
    sold = max(0, base + rng.choice([-50, -25, -10, 0, 0, 25]))
    rows.append(f"({j}, {rng.randint(1, m // 3 + 1)}, {k + 1}, {rng.randint(1, 5)}, {sold})")
for i in range(0, len(rows), 250):
    print("INSERT INTO order_items VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
