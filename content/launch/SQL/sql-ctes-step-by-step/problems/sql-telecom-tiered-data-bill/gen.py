# Args: seed subscribers sessions. Sessions from late October to early December; the last tenth of subscribers never use data.
import random
import sys

seed, ns, nu = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
plans = ["(1, 'Lite', 199, 2, 3, 20, 30)", "(2, 'Plus', 349, 6, 4, 18, 27)", "(3, 'Max', 499, 12, 5, 15, 25)", "(4, 'Basic', 99, 0, 2, 25, 40)"]
subs = [f"({i}, 'User {i}', {rng.randint(1, 4)})" for i in range(1, ns + 1)]
active = list(range(1, ns - ns // 10))
rows = []
for i in range(1, nu + 1):
    month = rng.choice([10, 11, 11, 11, 11, 11, 11, 12])
    day = rng.choice([1, 30]) if rng.random() < 0.2 else rng.randint(1, 30)
    mb = "NULL" if rng.random() < 0.04 else str(rng.choice([rng.randint(0, 600), rng.randint(200, 3000), 1024, 2048]))
    rows.append(f"({i}, {rng.choice(active)}, '2026-{month:02d}-{day:02d} {rng.randint(0, 23):02d}:{rng.randint(0, 59):02d}:{rng.randint(0, 59):02d}', {mb})")
for table, data in (("plans", plans), ("subscribers", subs), ("usage_log", rows)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
