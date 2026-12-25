# Args: seed students. Prints INSERTs with random gaps in the three phone boxes.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aisha", "Bhumi", "Chhavi", "Diya", "Ela", "Farah", "Gita", "Heena"]
def box(p):
    return "NULL" if rng.random() < p else f"'98{rng.randint(0, 99999999):08d}'"
ids = list(range(1, n + 1))
rng.shuffle(ids)
rows = [f"({i}, '{rng.choice(names)}', {box(0.5)}, {box(0.4)}, {box(0.6)})" for i in ids]
for i in range(0, len(rows), 200):
    print("INSERT INTO students VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
