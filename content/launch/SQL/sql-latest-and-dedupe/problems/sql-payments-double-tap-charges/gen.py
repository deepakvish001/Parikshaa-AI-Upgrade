# Args: seed cards charges. Prints INSERTs with bursts of close taps.
import datetime
import random
import sys

seed, cards, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.datetime(2026, 11, 1, 9, 0, 0)
rows = []
while len(rows) < m:
    card = "NULL" if rng.random() < 0.05 else f"'C{rng.randint(1, cards)}'"
    shop = rng.choice(["Cafe", "Books"])
    amount = rng.choice([40, 100])
    t = start + datetime.timedelta(seconds=rng.randrange(36000))
    for _ in range(rng.choice([1, 1, 2, 3, 6])):
        rows.append((card, shop, amount, t))
        t += datetime.timedelta(seconds=rng.choice([0, 30, 70, 90, 119, 120, 121, 200]))
rows = rows[:m]
rng.shuffle(rows)
out = [f"({i}, {c}, '{s}', {a}, '{t:%Y-%m-%d %H:%M:%S}')" for i, (c, s, a, t) in enumerate(rows, 1)]
for i in range(0, len(out), 300):
    print("INSERT INTO charges VALUES\n" + ",\n".join(out[i:i + 300]) + ";")
