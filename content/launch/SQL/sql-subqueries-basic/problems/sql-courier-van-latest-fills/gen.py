# Args: seed vans entries. Prints INSERTs.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 11, 1)
rows = []
for j in range(1, m + 1):
    van = rng.randint(1, n)
    last = 60 - van % 7 * 3
    day = start + datetime.timedelta(days=rng.randint(last - 12, last))
    km = "NULL" if rng.random() < 0.1 else str(rng.randint(1000, 90000))
    void = 1 if rng.random() < 0.12 else 0
    rows.append(f"({j}, 'V{van}', '{day.isoformat()}', {km}, {void})")
for i in range(0, len(rows), 250):
    print("INSERT INTO fuel_logs VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
