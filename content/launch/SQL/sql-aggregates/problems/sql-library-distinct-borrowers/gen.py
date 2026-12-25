import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    day = rng.choice(["2028-01-31", "2028-02-01", "2028-02-14", "2028-02-28", "2028-02-29", "2028-03-01"])
    if rng.random() < 0.15:
        rows.append(f"({i}, NULL, NULL, '{day}')")
    else:
        member = rng.randint(1, 120)
        rows.append(f"({i}, {member}, 'Name{member % 35}', '{day}')")
for k in range(0, len(rows), 250):
    print("INSERT INTO loans VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
