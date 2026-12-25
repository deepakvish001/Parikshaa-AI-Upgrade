# Args: seed deliveries.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
slabs = ["(1, 1, 3, 2)", "(2, 4, 7, 4)", "(3, 8, 15, 6)", "(4, 21, 30, 9)", "(5, 31, NULL, 12)"]
rows = []
for i in rng.sample(range(1, 4 * n), n):
    due = datetime.date(2026, 1, 1) + datetime.timedelta(days=rng.randrange(800))
    late = rng.choice([rng.randint(-5, 0), rng.randint(1, 7), rng.randint(8, 30), rng.randint(31, 90)])
    got = "NULL" if rng.random() < 0.1 else f"'{due + datetime.timedelta(days=late)}'"
    rows.append(f"({i}, {rng.randint(1, 40)}, '{due}', {got}, {rng.randint(1, 500) * 100})")
print("INSERT INTO slabs VALUES " + ", ".join(slabs) + ";")
for i in range(0, len(rows), 250):
    print("INSERT INTO deliveries VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
