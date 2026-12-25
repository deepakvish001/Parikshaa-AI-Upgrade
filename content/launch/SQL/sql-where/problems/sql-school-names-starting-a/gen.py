# Args: seed rows. Students with many names.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
table = "students"
names = ["Anita", "Arjun", "Al", "Aishwarya", "Abhay", "Ravi", "Meena", "Bharat", "Sana", "Kavya", "Om", "Asha"]
rows = [f"({i}, '{rng.choice(names)}', {rng.randint(1, 12)})" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO " + table + " VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
