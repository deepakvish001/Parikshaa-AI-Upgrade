# Args: seed students. Three required modules plus one extra; retakes, ungraded and late attempts.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def insert(table, rows):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")


insert("students", [f"({i}, 'Student {i}', 'batch-{rng.randint(1, 4)}')" for i in range(1, n + 1)])
insert("required_modules", ["(1, 'Select', 40, '2026-11-20')", "(2, 'Joins', 50, '2026-11-25')", "(3, 'Windows', 40, '2026-11-30')"])
rows = []
for s in range(1, n + 1):
    for m in [1, 2, 3, 4]:
        for _ in range(rng.choice([0, 1, 1, 2, 3] if m < 4 else [0, 1])):
            day = datetime.date(2026, 11, 1) + datetime.timedelta(days=rng.randint(0, 33))
            score = rng.choice(["NULL", 30, 40, 50, 60, 70, 80, 90, 100])
            rows.append(f"({len(rows) + 1}, {s}, {m}, '{day}', {score})")
insert("attempts", rows)
