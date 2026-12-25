# Args: seed loans members.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2025, 10, 1)
edges = ["2025-12-31", "2026-01-01", "2026-12-31", "2027-01-01"]
rows = []
for i in range(1, n + 1):
    day = rng.choice(edges) if rng.random() < 0.1 else (start + datetime.timedelta(days=rng.randrange(560))).isoformat()
    cat = rng.choice(["Fiction", "Textbook", "Science", "Biography", "Textbook"])
    rows.append(f"({i}, {rng.randint(1, m)}, '{cat}', '{day}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO loans VALUES " + ", ".join(rows[i:i + 250]) + ";")
