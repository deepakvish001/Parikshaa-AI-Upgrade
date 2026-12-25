# Args: seed admissions readings. Prints INSERTs for full wards.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Binu", "Chand", "Dolly", "Esha", "Fahad", "Gita", "Hema", "Irfan", "Jai"]
adm = []
for i in range(1, n + 1):
    gone = "'2026-12-24'" if rng.random() < 0.2 else "NULL"
    adm.append(f"({i}, '{rng.choice(names)}', 'B{i}', {gone})")
reads = []
for j in range(1, m + 1):
    temp = "NULL" if rng.random() < 0.15 else str(rng.randint(360, 400) / 10)
    when = f"2026-12-{rng.randint(23, 25)} {rng.choice(['02', '06', '10', '22'])}:00"
    reads.append(f"({j}, {rng.randint(1, n)}, '{when}', {temp})")
TABLES = (("admissions", adm), ("readings", reads))
for table, rows in TABLES:
    for k in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
