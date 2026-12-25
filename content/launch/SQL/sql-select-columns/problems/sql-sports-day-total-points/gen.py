# Args: seed entries. Prints results of a big sports day.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
names = ["Ajay", "Bina", "Chetan", "Disha", "Ekta", "Faiz", "Gopal", "Hina", "Isha", "Jatin", "Komal", "Laxmi"]
rows = [f"({i + 1}, '{rng.choice(names)}', {rng.randint(0, 5)}, {rng.randint(0, 5)}, {rng.choice([-2, 0, 1, 3, 5])})" for i in range(n)]
for i in range(0, n, 200):
    print("INSERT INTO results VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
