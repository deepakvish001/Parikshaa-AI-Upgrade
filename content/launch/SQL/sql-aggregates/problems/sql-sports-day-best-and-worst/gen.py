import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    event = rng.choice(["100 m", "100 m", "200 m", "1000 m"])
    base = {"100 m": 12, "200 m": 25, "1000 m": 180}[event]
    time = "NULL" if rng.random() < 0.1 else str(round(base + rng.random() * base / 3, 1))
    rows.append(f"({i}, 'Athlete{rng.randint(1, 200)}', '{event}', {time})")
for k in range(0, len(rows), 250):
    print("INSERT INTO results VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
