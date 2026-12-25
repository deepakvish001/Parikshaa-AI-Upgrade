# Args: seed rows. Prints INSERTs mixing NULL, empty text and real numbers.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anu", "Bala", "Charu", "Dinesh", "Ekta", "Firoz", "Gopal", "Harsh"]
def box():
    pick = rng.random()
    return "NULL" if pick < 0.3 else "''" if pick < 0.6 else f"'97{rng.randint(0, 99999999):08d}'"
rows = [f"({i}, '{rng.choice(names)}', {box()}, {box()})" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO contacts VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
