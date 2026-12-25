# Args: seed suppliers. Some suppliers send steadily, some miss a month; names repeat.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Metals", "Plastics", "Cables", "Glass", "Gears", "Tubes", "Springs", "Belts"]
heads = ["Ravi", "Sona", "Tara", "Vani", "Yash", "Zoya"]
ids = rng.sample(range(100, 100 + 5 * n), n)
print("INSERT INTO suppliers VALUES\n" + ",\n".join(f"({i}, '{rng.choice(heads)} {rng.choice(words)}')" for i in ids) + ";")
rows = []
for i in ids:
    months = [(2028, 1), (2028, 2), (2028, 3)]
    if rng.random() < 0.45:
        months.pop(rng.randrange(3))
    months += [(2027, rng.randint(1, 3)), (2028, rng.choice([4, 5]))]
    for y, m in months:
        for _ in range(rng.choice([1, 1, 1, 2, 3])):
            last = {1: 31, 2: 29, 3: 31, 4: 30, 5: 31}[m] if y == 2028 else 28
            day = last if rng.random() < 0.3 else rng.randint(1, last)
            qty = "NULL" if rng.random() < 0.06 else (0 if rng.random() < 0.08 else rng.randint(1, 500))
            rows.append(f"({len(rows) + 1}, {i}, '{y}-{m:02d}-{day:02d}', {qty})")
for i in range(0, len(rows), 250):
    print("INSERT INTO deliveries VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
