# Args: seed patients stays. Prints INSERTs for a year of admissions.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anil", "Bela", "Cyrus", "Dina", "Farid", "Gauri", "Hari", "Ira", "Jas", "Kabir", "Lina", "Manu"]
people = {i: rng.choice(names) for i in range(1, n + 1)}
start = datetime.date(2026, 1, 1)
rows = []
for j in range(1, m + 1):
    who = rng.randint(1, n)
    came = start + datetime.timedelta(days=rng.randint(0, 360))
    left = came + datetime.timedelta(days=rng.choice([0, 1, 2, 3, 7, 20]))
    out = "NULL" if rng.random() < 0.05 else f"'{left.isoformat()}'"
    rows.append(f"({j}, {who}, '{people[who]}', '{came.isoformat()}', {out})")
TABLES = (("stays", rows),)
for table, rows in TABLES:
    for k in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
