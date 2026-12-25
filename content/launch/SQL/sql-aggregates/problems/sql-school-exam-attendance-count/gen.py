import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    marks = "NULL" if rng.random() < 0.15 else str(rng.randint(0, 100))
    rows.append(f"({i}, 'Student{rng.randint(1, 300)}', {marks})")
for k in range(0, len(rows), 250):
    print("INSERT INTO exam_sheet VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
