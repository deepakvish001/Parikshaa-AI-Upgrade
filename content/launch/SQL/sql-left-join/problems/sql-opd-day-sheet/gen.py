# Args: seed doctors appointments. Prints INSERTs for a busy OPD.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Dr. Asha", "Dr. Bimal", "Dr. Chitra", "Dr. Dev", "Dr. Ekta", "Dr. Farid", "Dr. Geeta", "Dr. Harsh"]
docs = [f"({i}, '{rng.choice(names)}', '{rng.choice(['ENT', 'Skin', 'Eye', 'Bones'])}')" for i in range(1, n + 1)]
print("INSERT INTO doctors VALUES\n" + ",\n".join(docs) + ";")
rows = []
for j in range(1, m + 1):
    doc = rng.randint(1, max(1, n - n // 10))
    day = "2026-03-31" if rng.random() < 0.4 and doc % 7 else rng.choice(["2026-03-30", "2026-04-01", "2025-03-31"])
    status = "cancelled" if doc % 11 == 0 else rng.choice(["seen", "seen", "seen", "missed", "cancelled"])
    fee = "NULL" if rng.random() < 0.2 else str(rng.choice([0, 200, 300, 500]))
    rows.append(f"({j}, {doc}, '{day}', '{status}', {fee})")
for i in range(0, len(rows), 250):
    print("INSERT INTO appointments VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
