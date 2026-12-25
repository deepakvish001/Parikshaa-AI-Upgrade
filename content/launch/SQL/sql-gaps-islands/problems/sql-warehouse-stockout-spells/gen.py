# Args: seed items days. Sparse closing-stock counts with repeated zeros and some uncounted (NULL) rows.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 6, 1)
print("INSERT INTO items VALUES\n" + ",\n".join(f"({i}, 'Item {i}')" for i in range(1, n + 1)) + ";")
rows = []
for i in range(1, n + 1):
    empty = False
    for d in range(days):
        if rng.random() < 0.6:
            continue
        if rng.random() < 0.35:
            empty = not empty
        qty = rng.choice([0, 0, -2]) if empty else rng.randint(1, 90)
        cell = "NULL" if rng.random() < 0.08 else str(qty)
        rows.append(f"({i}, '{first + datetime.timedelta(days=d)}', {cell})")
for j in range(0, len(rows), 300):
    print("INSERT INTO stock_counts VALUES\n" + ",\n".join(rows[j:j + 300]) + ";")
print(f"INSERT INTO report VALUES ('{first + datetime.timedelta(days=days - 10)}');")
