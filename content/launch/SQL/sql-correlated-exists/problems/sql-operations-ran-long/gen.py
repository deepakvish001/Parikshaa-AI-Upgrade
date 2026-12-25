# Args: seed operations. Prints INSERTs for a year of operations.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
surgeons = ["Dr. Iyer", "Dr. Khan", "Dr. Rao", "Dr. Sen", "Dr. Das", "Dr. Nair"]
base = {"Hernia": 70, "Cataract": 25, "Appendix": 95, "Bypass": 260, "Knee": 120}
ops = []
for i in range(1, n + 1):
    kind = rng.choice(list(base))
    status = "abandoned" if rng.random() < 0.12 else "done"
    if rng.random() < 0.1:
        minutes = "NULL"
    elif status == "abandoned":
        minutes = str(rng.randint(5, 40))
    else:
        minutes = str(base[kind] + rng.randint(-15, 20))
    ops.append(f"({i}, '{rng.choice(surgeons)}', '{kind}', '{status}', {minutes})")
TABLES = (("operations", ops),)
for table, rows in TABLES:
    for k in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
