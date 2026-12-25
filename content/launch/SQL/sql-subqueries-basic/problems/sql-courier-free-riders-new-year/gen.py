# Args: seed riders shifts. Prints INSERTs.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anil", "Bharti", "Dev", "Esther", "Firoz", "Gita", "Jai", "Kamal", "Lina", "Mohan"]
riders = [f"({i}, '{rng.choice(names)}', {0 if rng.random() < 0.15 else 1})" for i in range(1, n + 1)]
print("INSERT INTO riders VALUES\n" + ",\n".join(riders) + ";")
rows = []
for j in range(1, m + 1):
    day = rng.choice(["2026-12-30", "2026-12-31", "2026-12-31", "2027-01-01"])
    rider = "NULL" if j % 37 == 2 else str(rng.randint(1, n))
    helper = str(rng.randint(1, n)) if rng.random() < 0.25 else "NULL"
    if j <= 2:
        day = "2026-12-31"
    rows.append(f"({j}, '{day}', {rider}, {helper})")
for i in range(0, len(rows), 250):
    print("INSERT INTO shifts VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
