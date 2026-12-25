# Args: seed residents blocks rooms. Prints a crowded hostel.
import random

seed, n, b, r = map(int, input().split())
rng = random.Random(seed)
names = ["Anita", "Bharti", "Chanda", "Daya", "Ekta", "Falak", "Gulab", "Heena", "Ira", "Juhi"]
rows = [f"({i + 1}, '{rng.choice(names)}', '{rng.choice('ABCDEF'[:b])}', {100 + rng.randint(1, r)})" for i in range(n)]
for i in range(0, n, 200):
    print("INSERT INTO residents VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
