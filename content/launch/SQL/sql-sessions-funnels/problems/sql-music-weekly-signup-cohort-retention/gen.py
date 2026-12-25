# Args: seed listeners days. Prints INSERTs: signups over the winter and their plays, many on the same day.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2027, 11, 29)
listeners, plays = [], []
for i in range(1, n + 1):
    joined = first + datetime.timedelta(days=rng.randrange(days))
    listeners.append(f"({i}, NULL)" if rng.random() < 0.04 else f"({i}, '{joined}')")
    if rng.random() < 0.15:
        continue
    for _ in range(rng.randint(1, 8)):
        day = joined + datetime.timedelta(days=rng.randint(0, 34))
        for _ in range(rng.randint(1, 2)):
            plays.append(f"({len(plays) + 1}, {i}, '{day}')")
print("INSERT INTO listeners VALUES\n" + ",\n".join(listeners) + ";")
for i in range(0, len(plays), 300):
    print("INSERT INTO plays VALUES\n" + ",\n".join(plays[i:i + 300]) + ";")
