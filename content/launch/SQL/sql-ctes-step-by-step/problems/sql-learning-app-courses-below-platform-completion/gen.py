# Args: seed courses enrolments. Courses of very different sizes; some never completed, some never joined.
import random
import sys

seed, nc, ne = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
courses = [f"({i}, 'Course {i % 90}')" for i in range(1, nc + 1)]
active = list(range(1, nc - 4))
weights = [rng.choice([1, 2, 5, 20, 80]) for _ in active]
chance = {c: rng.choice([0.0, 0.1, 0.35, 0.5, 0.65, 0.9, 1.0]) for c in active}
rows = []
for i, c in enumerate(rng.choices(active, weights=weights, k=ne), 1):
    done = f"'2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}'" if rng.random() < chance[c] else "NULL"
    rows.append(f"({i}, {c}, {rng.randint(1, 3000)}, {done})")
for table, data in (("courses", courses), ("enrolments", rows)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
