# Args: seed learners days. Study sittings with long habits, short gaps, split and missed days.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 1, 1)
print("INSERT INTO learners VALUES\n" + ",\n".join(f"({i}, 'Learner {i}')" for i in range(1, n + 1)) + ";")
rows = []
for u in range(1, n + 1):
    miss = rng.choice([0.02, 0.08, 0.15, 0.35])
    for d in range(days):
        if rng.random() < miss:
            continue
        parts = [rng.randint(10, 60)]
        roll = rng.random()
        if roll < 0.12:
            parts = [rng.randint(3, 6), rng.randint(3, 6)]
        elif roll < 0.15:
            parts = ["NULL"]
        for m in parts:
            rows.append(f"({len(rows) + 1}, {u}, '{first + datetime.timedelta(days=d)}', {m})")
for j in range(0, len(rows), 300):
    print("INSERT INTO sessions VALUES\n" + ",\n".join(rows[j:j + 300]) + ";")
print(f"INSERT INTO report VALUES ('{first + datetime.timedelta(days=days - 1)}');")
