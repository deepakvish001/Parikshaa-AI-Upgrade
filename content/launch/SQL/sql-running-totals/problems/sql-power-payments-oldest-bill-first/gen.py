# Args: seed meters months. Prints INSERTs: monthly bills entered out of order and irregular part payments.
import datetime
import random
import sys

seed, n, months = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
bills, pays = [], []
for m in range(1, n + 1):
    meter = f"MTR-{m:04d}"
    total = 0
    if rng.random() < 0.95:
        for k in range(rng.randint(1, months)):
            amt = 50 * rng.randint(2, 30)
            total += amt
            bills.append((meter, f"{2026 + k // 12}-{k % 12 + 1:02d}", amt))
    left = int(total * rng.choice([0, 0.3, 0.8, 1, 1.2]))
    if not total and rng.random() < 0.5:
        left = 500
    day = datetime.date(2026, 1, 10)
    while left > 0:
        amt = min(left, 50 * rng.randint(1, 40))
        left -= amt
        day += datetime.timedelta(days=rng.choice([0, 5, 20, 40]))
        pays.append((meter, day.isoformat(), amt))
rng.shuffle(bills)
for table, rows in (("bills", bills), ("payments", pays)):
    out = [f"({i}, '{a}', '{b}', {c})" for i, (a, b, c) in enumerate(rows, 1)]
    for k in range(0, len(out), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(out[k:k + 300]) + ";")
