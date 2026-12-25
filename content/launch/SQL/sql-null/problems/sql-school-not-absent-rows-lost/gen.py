# Args: seed count. Prints INSERTs for an attendance register.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aarav", "Bhavna", "Chirag", "Dia", "Ekta", "Farid"]
days = ["2026-11-13", "2026-11-16", "2026-11-17"]
rows = []
for i in rng.sample(range(n), n):
    status = rng.choice(["P", "P", "A", "L", None])
    value = "NULL" if status is None else f"'{status}'"
    rows.append(f"('{days[i % 3]}', {i // 3 + 1}, '{rng.choice(names)}', {value})")
for i in range(0, len(rows), 250):
    print("INSERT INTO attendance VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
