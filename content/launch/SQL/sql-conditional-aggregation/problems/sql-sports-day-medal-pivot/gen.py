# Args: seed finishes. Prints INSERTs for a long sports meet.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    house = rng.choice(["Red", "Blue", "Green", "Yellow", "White", "Orange"])
    if house == "White":
        position = rng.choice(["NULL", "4", "5"])
    elif house == "Orange":
        position = rng.choice(["2", "3", "4"])
    else:
        position = rng.choice(["1", "2", "3", "4", "5", "6", "NULL"])
    rows.append(f"({i}, 'event {(i - 1) // 6 + 1}', '{house}', {position})")
for i in range(0, len(rows), 250):
    print("INSERT INTO finishes VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
