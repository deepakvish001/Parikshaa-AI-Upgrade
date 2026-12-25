# Args: seed players rows. Prints INSERTs: double headers, rearranged match numbers, missed bats.
import datetime
import random
import sys

seed, players, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 1, 1)
rows = []
for k in range(1, players + 1):
    for match_no in range(1, n // players + 1):
        day = start + datetime.timedelta(match_no // 3 * 2 + (rng.randint(0, 9) if rng.random() < 0.1 else 0))
        runs = "NULL" if rng.random() < 0.1 else str(int(rng.triangular(0, 120, 10)))
        rows.append(f"('Player {k:02d}', {match_no}, '{day}', {runs})")
for i in range(0, len(rows), 250):
    print("INSERT INTO innings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
