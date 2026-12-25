# Args: seed products lines.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
base = datetime.date(2028, 1, 1)
sales, windows = [], []
for p in range(1, n + 1):
    day = rng.randint(0, 20)
    for k in range(rng.choice([0, 1, 2, 3])):
        end = day + rng.randint(0, 6)
        last = base + datetime.timedelta(end)
        stop = "NULL" if k == 2 else f"'{last}'"
        sales.append(f"({len(sales) + 1}, {p}, '{base + datetime.timedelta(day)}', {stop})")
        windows.append((p, day, end))
        day = end + rng.randint(1, 8)
lines, backs = [], []
for i in range(1, m + 1):
    if windows and rng.random() < 0.7:
        p, a, b = rng.choice(windows)
        day = rng.choice([a, b, rng.randint(a, b), b + 1])
    else:
        p, day = rng.randint(1, n), rng.randint(0, 80)
    clock = rng.choice(["00:00:00", "09:15:00", "18:40:00", "23:59:59"])
    lines.append(f"({i}, {p}, '{base + datetime.timedelta(day)} {clock}', {rng.randint(1, 5)})")
    for _ in range(rng.choice([0, 0, 0, 1, 2])):
        backs.append(f"({len(backs) + 1}, {i}, {rng.randint(1, 2)})")
for table, rows in (("sales", sales), ("order_lines", lines), ("returns", backs)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
