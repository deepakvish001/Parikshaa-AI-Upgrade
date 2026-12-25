# Args: seed branches accounts. Prints accounts with negative, repeated and NULL balances.
import random
import sys

seed, b, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(n):
    k = rng.randrange(b)
    bal = "NULL" if rng.random() < 0.06 else str(rng.choice([rng.randint(-5000, 200000), 100 * rng.randint(0, 50), 1000 * (k + 1)]))
    rows.append(f"({10000 + i}, 'Branch {k:02d}', 'Holder {i}', {bal})")
for j in range(0, len(rows), 300):
    print("INSERT INTO accounts VALUES " + ", ".join(rows[j:j + 300]) + ";")
