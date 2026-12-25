# Args: seed courses cycle_count. A layered prerequisite graph with repeated rows, NULL rows and a few cycles.
import random
import sys

seed, n, cycles = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
courses = [f"({c}, 'Course {c}')" for c in ids]
rows = []
for k in range(1, n):
    for _ in range(rng.choice([0, 1, 1, 2, 3])):
        rows.append(f"({ids[k]}, {ids[rng.randint(max(0, k - 25), k - 1)]})")
    if rng.random() < 0.05:
        rows.append(f"({ids[k]}, NULL)")
for _ in range(cycles):
    k = rng.randint(n // 2, n - 8)
    rows.append(f"({ids[k + 3]}, {ids[k]})")
    rows.append(f"({ids[k]}, {ids[k + 3]})")
rows += rng.sample(rows, len(rows) // 20)
rng.shuffle(rows)
for name, data in (('courses', courses), ('prerequisites', rows)):
    for i in range(0, len(data), 250):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(data[i:i + 250]) + ";")
