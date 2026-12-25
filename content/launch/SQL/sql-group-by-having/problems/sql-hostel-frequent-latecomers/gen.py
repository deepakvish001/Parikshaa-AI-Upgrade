# Args: seed students. Each student gets entries on some August dates.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Nisha", "Tanvi", "Farah", "Latha", "Manya", "Oviya", "Pooja", "Ritu", "Sneha", "Uma"]
rows = []
for roll in range(1, n + 1):
    name = rng.choice(names)
    for day in rng.sample(range(1, 32), rng.randint(1, 9)):
        t = rng.choice(["19:30", "21:15", "21:59", "22:00", "22:00", "22:01", "22:40", "23:20"])
        rows.append(f"({len(rows) + 1}, {roll}, '{name}', '2026-08-{day:02d}', '{t}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO gate_entries VALUES " + ", ".join(rows[i:i + 250]) + ";")
