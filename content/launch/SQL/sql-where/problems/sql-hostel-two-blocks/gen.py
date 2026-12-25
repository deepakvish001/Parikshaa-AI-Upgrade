# Args: seed rows. Students spread over blocks A to F.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
table = "students"
names = ["Asha", "Binod", "Charu", "Dev", "Esha", "Farid", "Gopal", "Hina", "Ira", "Jay"]
rows = [f"({i}, '{rng.choice(names)}', '{rng.choice('ABCDEF')}')" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO " + table + " VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
