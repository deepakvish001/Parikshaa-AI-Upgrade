# Args: seed riders complaints. Prints INSERTs.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Bunty", "Farid", "Gopal", "Kiran", "Meena", "Omar", "Ravi", "Sunita", "Vikram"]
print("INSERT INTO riders VALUES\n" + ",\n".join(f"({i}, '{rng.choice(names)}')" for i in range(1, n + 1)) + ";")
rows = []
for j in range(1, m + 1):
    rider = "NULL" if rng.random() < 0.05 else str(rng.randint(1, n))
    kind = rng.choice(["damaged", "late", "late", "rude"])
    month, day = rng.choice([(10, 31), (11, rng.randint(1, 29)), (11, 30), (12, 1)])
    rows.append(f"({j}, {rider}, '{kind}', '2026-{month:02d}-{day:02d} {rng.randint(8, 21):02d}:{rng.randint(0, 59):02d}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO complaints VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
