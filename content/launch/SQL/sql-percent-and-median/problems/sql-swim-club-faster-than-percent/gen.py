# Args: seed groups swimmers max_heats. Prints swimmers and swims with coarse times (many dead heats).
import random
import sys

seed, g, n, most = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO swimmers VALUES " + ", ".join(f"({i}, 'Swimmer {i:04d}', 'Group {rng.randrange(g):02d}')" for i in range(1, n + 1)) + ";")
rows = []
for i in range(1, n + 1):
    for _ in range(rng.randint(0, most)):
        t = "NULL" if rng.random() < 0.06 else str(100 * rng.randint(250, 420))
        rows.append(f"({len(rows) + 1}, {i}, {t})")
for k in range(0, len(rows), 300):
    print("INSERT INTO swims VALUES " + ", ".join(rows[k:k + 300]) + ";")
