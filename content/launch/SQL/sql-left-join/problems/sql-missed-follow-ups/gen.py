# Args: seed discharges visits. Prints INSERTs with visits close to the 14 day limit.
import random
import sys
from datetime import date, timedelta

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Gopal", "Hina", "Imran", "Juhi", "Karan", "Lata", "Manav", "Nisha"]
left = {}
rows = []
for i in range(1, n + 1):
    left[i] = date(2027, 12, 1) + timedelta(days=rng.randint(0, 120))
    rows.append(f"({i}, '{rng.choice(names)}', '{left[i]}')")
print("INSERT INTO discharges VALUES\n" + ",\n".join(rows) + ";")
rows = []
for j in range(1, m + 1):
    who = rng.randint(1, max(1, n - n // 8))
    gap = rng.choice([0, 1, 3, 7, 13, 14, 15, 21, 40, -2])
    attended = rng.choice(["1", "1", "0", "NULL"])
    rows.append(f"({j}, {who}, '{left[who] + timedelta(days=gap)}', {attended})")
for i in range(0, len(rows), 250):
    print("INSERT INTO follow_ups VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
