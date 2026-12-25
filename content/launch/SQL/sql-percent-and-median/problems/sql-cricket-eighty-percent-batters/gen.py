# Args: seed teams players max_innings. Prints innings rows; totals often tie.
import random
import sys

seed, teams, players, most = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for t in range(teams):
    for p in range(players):
        step = rng.choice([1, 10, 25])
        for _ in range(rng.randint(0, most)):
            runs = "NULL" if rng.random() < 0.07 else str(step * rng.randint(0, 100 // step))
            rows.append(f"({len(rows) + 1}, 'Team {t:02d}', 'Player {p:02d}', {runs})")
for k in range(0, len(rows), 300):
    print("INSERT INTO innings VALUES " + ", ".join(rows[k:k + 300]) + ";")
