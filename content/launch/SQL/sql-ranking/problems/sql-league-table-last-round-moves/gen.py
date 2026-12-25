# Args: seed teams rounds. Prints teams and results with byes, washed-out matches and late joiners.
import random, sys
seed, n, rounds = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
teams = [f"Club {i:03d}" for i in range(1, n + 1)]
print("INSERT INTO teams VALUES " + ", ".join(f"('{t}')" for t in teams) + ";")
playing = teams[:-2]
rows, mid = [], 0
for r in range(1, rounds + 1):
    order = rng.sample(playing, len(playing))
    order = order[: len(order) - 2 * rng.randint(1, 3)]
    for a, b in zip(order[::2], order[1::2]):
        mid += 1
        w = "NULL" if rng.random() < 0.15 else f"'{rng.choice([a, b])}'"
        rows.append(f"({mid}, {r}, '{a}', '{b}', {w})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO results VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
