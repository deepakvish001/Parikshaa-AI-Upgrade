# Args: seed houses events rows.
import random
import sys

seed, h, e, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
# Each house enters its own few events, so some houses fall short of three.
entered = {i: rng.sample(range(1, e + 1), rng.randint(1, min(e, 6))) for i in range(1, h + 1)}
rows = []
for i in range(1, n + 1):
    house = rng.randint(1, h)
    pos = rng.choice(["1", "2", "3", "4", "5", "6", "NULL"])
    rows.append(f"({i}, 'House {house}', 'Event {rng.choice(entered[house])}', 'S{rng.randint(1, 60)}', {pos})")
for i in range(0, len(rows), 250):
    print("INSERT INTO results VALUES " + ", ".join(rows[i:i + 250]) + ";")
