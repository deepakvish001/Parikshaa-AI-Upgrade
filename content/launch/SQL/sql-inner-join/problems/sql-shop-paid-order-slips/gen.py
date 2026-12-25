# Args: seed customers orders.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Ravi", "Meena", "Farid", "Gita", "Harsh", "Ila", "Jai"]
cities = ["Pune", "Indore", "Kochi", "Patna", "Jaipur"]
ids = rng.sample(range(1, 5000), n)
print("INSERT INTO customers VALUES\n" + ",\n".join(f"({i}, '{rng.choice(names)}', '{rng.choice(cities)}')" for i in ids) + ";")
rows = []
for o in range(1, m + 1):
    who = "NULL" if rng.random() < 0.1 else rng.choice(ids)
    status = rng.choice(["paid", "paid", "paid", "pending", "cancelled"])
    rows.append(f"({o}, {who}, {rng.randint(1, 40) * 50}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO orders VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
