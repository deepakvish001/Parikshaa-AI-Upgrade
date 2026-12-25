# Args: seed players innings. Prints INSERTs: a long season with did-not-bat rows and same-day innings.
import random
import sys

seed, players, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = [f"({p}, 'Player {p}')" for p in range(1, players + 1)]
print("INSERT INTO players VALUES\n" + ",\n".join(rows) + ";")
days = [f"2026-{m:02d}-{d:02d}" for m in (10, 11) for d in range(1, 29, 2)]
rows = []
for i in range(1, n + 1):
    runs = "NULL" if rng.random() < 0.15 else str(rng.randint(0, 120))
    rows.append(f"({i}, {rng.randint(1, players)}, '{rng.choice(days)}', {runs})")
for i in range(0, len(rows), 250):
    print("INSERT INTO innings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
