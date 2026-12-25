# Args: seed doctors prescriptions dispensings. Part fills and returns are common.
import random
import sys

seed, n, m, k = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Dr. Rao", "Dr. Sen", "Dr. Tiwari", "Dr. Usha", "Dr. Verma"]
meds = ["Paracetamol", "Amoxicillin", "Cetirizine", "Insulin", "ORS"]
print("INSERT INTO doctors VALUES\n" + ",\n".join(f"({i}, '{rng.choice(names)}')" for i in range(1, n + 1)) + ";")
rows = [f"({i}, {rng.randint(1, max(1, n - n // 8))}, '{rng.choice(meds)}')" for i in range(1, m + 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO prescriptions VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
rows = []
for j in range(1, k + 1):
    rx = rng.randint(1, max(1, m - m // 5))
    returned = 1 if rng.random() < 0.3 else 0
    rows.append(f"({j}, {rx}, '2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}', {returned})")
for i in range(0, len(rows), 250):
    print("INSERT INTO dispensings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
