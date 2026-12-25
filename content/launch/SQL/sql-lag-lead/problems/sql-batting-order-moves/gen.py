# Args: seed players rows. Prints INSERTs: shuffled match numbers, few positions so repeats are common.
import datetime
import random
import sys

seed, players, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
matches = n // players
ids = list(range(1, matches + 1))
rng.shuffle(ids)
rows = []
for k, match_id in enumerate(ids):
    day = datetime.date(2024, 1, 1) + datetime.timedelta(days=k - (1 if k % 11 == 10 else 0))
    for p in range(players):
        pos = "NULL" if rng.random() < 0.2 else str(rng.choice([1, 2, 3]))
        rows.append(f"({match_id}, 'Player {p + 1:02d}', '{day}', {pos})")
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO lineups VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
