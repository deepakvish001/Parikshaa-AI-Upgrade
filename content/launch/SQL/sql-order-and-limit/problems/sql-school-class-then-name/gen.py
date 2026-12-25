# Args: seed students. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aditi", "Arun", "Bina", "Dev", "Farah", "Gopal", "Isha", "Kabir", "Meena", "Neha", "Omar", "Ravi", "Sana", "Tara", "Vivek", "Zoya"]
rows = [f"({i}, {rng.randint(1, 12)}, '{rng.choice(names)}')" for i in range(1, n + 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO students VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
