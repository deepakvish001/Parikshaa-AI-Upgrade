# Args: seed students. Prints INSERTs for many students and their tests.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aman", "Bharti", "Chirag", "Divya", "Eshan", "Farah", "Gopal", "Hina", "Irfan", "Neha", "Ravi", "Sana"]
rows = []
for roll in range(1, n + 1):
    name = rng.choice(names)
    floor = rng.choice([30, 55, 58, 60, 62, 70])
    for test in ["Unit 1", "Unit 2", "Mid", "Final", "Viva"][: rng.randint(1, 5)]:
        marks = "NULL" if rng.random() < 0.12 else str(rng.randint(floor, 100))
        rows.append(f"({len(rows) + 1}, {roll}, '{name}', '{test}', {marks})")
for i in range(0, len(rows), 250):
    print("INSERT INTO results VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
