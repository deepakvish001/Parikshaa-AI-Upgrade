# Args: seed cinemas cars. Prints INSERTs: parking stays over a few days, many sharing minutes, some still inside.
import datetime
import random
import sys

seed, n, cars = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 12, 30, 9, 0)
rows = []
i = 0
for c in range(1, n + 1):
    for _ in range(cars):
        i += 1
        a = first + datetime.timedelta(minutes=15 * rng.randrange(0, 300))
        b = a + datetime.timedelta(minutes=15 * rng.randint(1, 16))
        out = "NULL" if rng.random() < 0.01 else f"'{b:%Y-%m-%d %H:%M}'"
        rows.append(f"({i}, 'Screen House {c:02d}', '{a:%Y-%m-%d %H:%M}', {out})")
rng.shuffle(rows)
for k in range(0, len(rows), 300):
    print("INSERT INTO parking_slips VALUES\n" + ",\n".join(rows[k:k + 300]) + ";")
