# Args: seed count. Prints INSERTs for a big class list.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anu", "Bala", "Chirag", "Disha", "Faiz", "Gita", "Hari", "Ila"]
rows = [f"({i}, '{rng.choice(names)}', {rng.choice([0, 32, 33, 34, 100, rng.randint(0, 100)])})" for i in range(1, n + 1)]
print("INSERT INTO results VALUES\n" + ",\n".join(rows) + ";")
