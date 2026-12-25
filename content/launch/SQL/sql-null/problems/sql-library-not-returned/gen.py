# Args: seed count. Prints INSERTs for library loans.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Anil", "Bharti", "Charan", "Disha", "Eshan", "Fatima", "Gopal", "Hema"]
books = ["Godaan", "Physics", "Algorithms", "Networks", "Malgudi Days"]
dues = ["2025-12-31", "2026-10-15", "2026-11-01", "2026-11-30", "2026-12-01", "2026-12-02", "2027-01-10"]
rows = []
for i in rng.sample(range(1, n * 3), n):
    back = "NULL" if rng.random() < 0.45 else f"'2026-{rng.randint(10, 12):02d}-{rng.randint(1, 28):02d}'"
    rows.append(f"({i}, '{rng.choice(names)}', '{rng.choice(books)}', '{rng.choice(dues)}', {back})")
for i in range(0, len(rows), 250):
    print("INSERT INTO loans VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
