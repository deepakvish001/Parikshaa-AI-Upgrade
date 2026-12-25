# Args: seed nurses. Prints INSERTs for a large nursing staff.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anita", "Bobby", "Celine", "Divya", "Esha", "Farah", "Gopal", "Hari", "Indu", "Jaya"]
nurses = [f"({i}, '{rng.choice(names)}', {rng.randint(0, 72)})" for i in range(1, n + 1)]
certs = []
for i in range(1, n + 1):
    for _ in range(rng.choice([0, 1, 1, 2])):
        till = rng.choice(["2026-06-30", "2026-12-30", "2026-12-31", "2027-01-01", "2027-09-30"])
        certs.append(f"({len(certs) + 1}, {i}, '{rng.choice(['ACLS', 'ACLS', 'BLS'])}', '{till}')")
leaves = []
for j in range(1, n + 1):
    who = "NULL" if j % 40 == 0 else str(rng.randint(1, n))
    day = rng.choice(["2026-12-30", "2026-12-31", "2026-12-31", "2027-01-01"])
    leaves.append(f"({j}, {who}, '{day}', '{rng.choice(['approved', 'approved', 'rejected'])}')")
for table, rows in (("nurses", nurses), ("certificates", certs), ("leaves", leaves)):
    for k in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
