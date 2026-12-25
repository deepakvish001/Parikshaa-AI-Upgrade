# Args: seed users months. Prints INSERTs: monthly payments with churn, failures, repeats and one dead month.
import random
import sys

seed, users, months = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
i = 0
for u in range(1, users + 1):
    start = rng.randrange(months)
    stay = rng.random()
    for k in range(start, months):
        if k == 9 or rng.random() > stay:
            continue
        for _ in range(rng.choice([1, 1, 1, 2])):
            i += 1
            y, m = divmod(k + 7, 12)
            status = rng.choice(['success'] * 8 + ['failed', 'refunded'])
            rows.append(f"({i}, {u}, '{2025 + y}-{m + 1:02d}-{rng.randint(1, 28):02d}', {rng.choice([0, 99, 199, 499])}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO payments VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
