# Args: seed rows. Prints INSERTs for batters; shirt numbers are unique, some have not batted.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = ["Aarav", "Meera", "Kabir", "Ishaan", "Tara", "Rohan", "Nikhil", "Zoya", "Dev", "Sana"]
middle = ["Kumar", "Singh", "Prasad", "Lal", "Devi", None, None, None]
last = ["Rao", "Sharma", "Khan", "Nair", "Gill", "Das", "Fernandes"]
shirts = rng.sample(range(0, 1000), n)
rows = []
for i in range(1, n + 1):
    m = rng.choice(middle)
    mid = "NULL" if m is None else f"'{m}'"
    r = rng.random()
    if r < 0.12:
        runs, balls, out = "NULL", "NULL", 0
    elif r < 0.22:
        runs, balls, out = 0, rng.randint(1, 9), rng.randint(0, 1)
    else:
        runs, balls, out = rng.randint(1, 140), rng.randint(1, 100), rng.randint(0, 1)
    rows.append(f"({i}, '{rng.choice(first)}', {mid}, '{rng.choice(last)}', {shirts[i - 1]}, {runs}, {balls}, {out})")
for i in range(0, len(rows), 250):
    print("INSERT INTO batters VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
