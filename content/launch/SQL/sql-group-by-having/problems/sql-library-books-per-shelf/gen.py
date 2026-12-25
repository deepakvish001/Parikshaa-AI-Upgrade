# Args: seed copies. Prints INSERTs for a whole library.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["River", "Night", "Stone", "Paper", "Green", "Silent", "Copper", "Winter"]
kinds = ["Tales", "Maps", "Songs", "Notes", "Roads", "Lessons"]
rows = []
for i in range(1, n + 1):
    title = f"{rng.choice(words)} {rng.choice(kinds)}"
    shelf = "NULL" if rng.random() < 0.08 else f"'{rng.choice('ABCDEF')}{rng.randint(1, 4)}'"
    rows.append(f"({i}, '{title}', {shelf})")
for i in range(0, n, 250):
    print("INSERT INTO copies VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
