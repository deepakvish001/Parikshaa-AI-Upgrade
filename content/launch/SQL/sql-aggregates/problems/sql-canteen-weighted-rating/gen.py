# Args: seed rows. Prints INSERTs for many days of kiosk rows.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 1, 1)
rows = []
for i in range(1, n + 1):
    stars = "NULL" if rng.random() < 0.1 else rng.randint(1, 5)
    votes = 0 if rng.random() < 0.1 else rng.randint(1, 60)
    rows.append(f"({i}, '{start + datetime.timedelta(days=i // 6)}', {stars}, {votes})")
for i in range(0, n, 250):
    print("INSERT INTO dosa_taps VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
