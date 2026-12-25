# Args: seed rows step. Prints INSERTs: accounts with repeating balances, closed and unreconciled ones.
import random
import sys

seed, n, step = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
numbers = list(range(1, n + 1))
rng.shuffle(numbers)
rows = []
for k in numbers:
    bal = "NULL" if rng.random() < 0.05 else str(step * rng.randint(-2, 200))
    status = "closed" if rng.random() < 0.1 else "open"
    rows.append(f"('AC{k:05d}', 'Holder {k}', {bal}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO accounts VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
