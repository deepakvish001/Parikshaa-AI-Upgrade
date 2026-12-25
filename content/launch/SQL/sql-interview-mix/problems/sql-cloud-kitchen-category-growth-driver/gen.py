# Args: seed orders. Several categories and dishes over two years, with gaps and refunds.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
menu = {"Biryani": ["Chicken", "Egg", "Veg"], "Dessert": ["Kheer", "Kulfi"], "Rolls": ["Egg", "Paneer", "Veg"],
        "Soup": ["Corn", "Tomato"], "Thali": ["Mini", "Full"]}
start = datetime.date(2025, 3, 1)
rows = []
for i in range(1, n + 1):
    cat = rng.choice(list(menu))
    while True:
        d = start + datetime.timedelta(days=rng.randint(0, 600))
        if not (cat == "Soup" and d.month in (4, 5, 6)) and not (cat == "Thali" and d < datetime.date(2025, 9, 1)):
            break
    amount = rng.randint(50, 400)
    if rng.random() < (0.5 if cat == "Soup" and d.month == 7 else 0.05):
        amount = -amount
    rows.append(f"({i}, '{d}', '{cat}', '{rng.choice(menu[cat])}', {amount})")
for i in range(0, len(rows), 300):
    print("INSERT INTO orders VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
