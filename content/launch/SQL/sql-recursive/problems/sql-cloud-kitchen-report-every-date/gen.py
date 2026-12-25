# Args: seed days orders. Prints INSERTs: a report window and food orders around it.
import datetime
import random
import sys

seed, days, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2027, 6, 1)
last = first + datetime.timedelta(days=days - 1)
print(f"INSERT INTO report_window VALUES ('{first}', '{last}');")
closed = {rng.randrange(-5, days + 5) for _ in range(days // 8)}
rows = []
for i in range(1, n + 1):
    off = rng.randrange(-5, days + 5)
    if off in closed:
        off += 1
    day = first + datetime.timedelta(days=off)
    clock = "00:00" if rng.random() < 0.03 else f"{rng.randrange(24):02d}:{rng.randrange(60):02d}"
    status = rng.choice(["delivered"] * 7 + ["cancelled", "returned"])
    amount = "NULL" if rng.random() < 0.05 else str(rng.randint(0, 900))
    rows.append(f"({i}, '{day} {clock}', '{status}', {amount})")
for i in range(0, len(rows), 300):
    print("INSERT INTO orders VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
