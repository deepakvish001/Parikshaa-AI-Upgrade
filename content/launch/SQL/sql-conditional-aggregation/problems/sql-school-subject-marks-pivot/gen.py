# Args: seed students rows. Prints INSERTs for a marks register with retests and absences.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aarav", "Diya", "Kabir", "Meher", "Nikhil", "Riya", "Sahil", "Tanvi", "Uday", "Zoya"]
who = [(1000 + i, rng.choice(names)) for i in range(n)]
rows = []
for j in range(1, m + 1):
    roll, name = rng.choice(who)
    subject = rng.choice(["Maths", "Science", "English", "Hindi"])
    score = "NULL" if rng.random() < 0.15 else rng.choice([0, rng.randint(0, 100), rng.randint(30, 100)])
    rows.append(f"({j}, {roll}, '{name}', '{subject}', {score})")
for i in range(0, len(rows), 250):
    print("INSERT INTO marks VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
