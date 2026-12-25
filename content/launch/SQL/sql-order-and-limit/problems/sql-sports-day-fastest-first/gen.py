# Args: seed rows. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anu", "Bhavna", "Chetan", "Divya", "Eshan", "Farah", "Gopal", "Hina", "Irfan", "Jaya"]
times = rng.sample(range(950, 2400), n)
rows = [f"({rng.randint(1, 8)}, '{rng.choice(names)}', {t})" for t in times]
print("INSERT INTO runs VALUES\n" + ",\n".join(rows) + ";")
