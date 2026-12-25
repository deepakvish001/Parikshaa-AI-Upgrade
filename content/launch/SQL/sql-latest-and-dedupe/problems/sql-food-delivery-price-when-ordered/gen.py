# Args: seed dishes price_rows lines. Prints INSERTs with many same-day and same-second price rows.
import random
import sys

seed, d, h, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def batch(table, rows):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")


def stamp():
    return f"2026-11-{rng.randint(1, 12):02d} {rng.choice([8, 12, 16, 20]):02d}:00:00"


prices = []
for i in range(1, h + 1):
    price = "NULL" if rng.random() < 0.06 else str(rng.randint(5, 40) * 10)
    prices.append(f"({i}, {rng.randint(1, d)}, '{stamp()}', {price})")
batch("price_history", prices)
batch("order_lines", [f"({i}, {i // 3 + 1}, {rng.randint(1, d + 2)}, {rng.randint(-1, 4)}, '{stamp()}')" for i in range(1, n + 1)])
