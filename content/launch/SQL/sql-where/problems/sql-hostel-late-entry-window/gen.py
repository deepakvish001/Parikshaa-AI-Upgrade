# Args: seed count. Prints INSERTs for a gate register.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Bela", "Chitra", "Divya", "Esha", "Farah", "Gita", "Hina"]
days = ["2025-11-10", "2026-10-31", "2026-11-01", "2026-11-02", "2026-11-17", "2026-11-29", "2026-11-30", "2026-12-01"]
times = ["00:00", "02:15", "03:59", "04:00", "04:01", "12:00", "21:00", "22:29", "22:30", "22:31", "23:59"]
rows = []
for i in rng.sample(range(1, n * 3), n):
    rows.append(f"({i}, '{rng.choice(names)}', '{rng.choice(days)}', '{rng.choice(times)}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO entries VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
