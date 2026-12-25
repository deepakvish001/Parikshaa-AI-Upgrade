# Args: seed riders days. Prints INSERTs: one or two shifts per rider per day, stacked orders, some never marked dropped.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2026, 11, 1)
stamp = lambda m: f"{first + datetime.timedelta(minutes=m):%Y-%m-%d %H:%M}"
riders, shifts, orders = [], [], []
order_ids = list(range(1, n * days * 16 + 1))
rng.shuffle(order_ids)
sid = 0
for k in range(1, n + 1):
    name = f"R{k:03d}"
    riders.append(f"('{name}', 'Zone {k % 5}')")
    if k % 17 == 0:
        continue
    for d in range(days):
        for hour in ([9] if rng.random() < 0.6 else [9, 17]):
            sid += 1
            start = d * 1440 + hour * 60
            end = start + rng.choice([180, 240, 300])
            shifts.append(f"({sid}, '{name}', '{stamp(start)}', '{stamp(end)}')")
            for _ in range(rng.randint(0, 8)):
                pick = start + 5 * rng.randrange((end - start) // 5)
                drop = "NULL" if rng.random() < 0.03 else f"'{stamp(pick + 5 * rng.randint(1, 10))}'"
                orders.append(f"({order_ids.pop()}, '{name}', '{stamp(pick)}', {drop})")
for table, data in (("riders", riders), ("shifts", shifts), ("orders", orders)):
    for i in range(0, len(data), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 300]) + ";")
