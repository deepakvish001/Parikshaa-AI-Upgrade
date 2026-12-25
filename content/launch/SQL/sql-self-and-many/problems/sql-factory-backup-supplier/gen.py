# Args: seed suppliers parts.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Arka", "Bharani", "Coral", "Deccan", "Ekta", "Falcon", "Girnar", "Himadri"]
sups = [f"({s}, '{rng.choice(words)} {rng.choice(['Tools', 'Forge', 'Alloys'])}')" for s in range(1, n + 1)]
quotes = []
for s in range(1, n + 1):
    for p in rng.sample(range(1, m + 1), rng.choice([0, 1, 1, 2, 2, 3, 4, m - 2])):
        for _ in range(rng.choice([1, 1, 1, 2, 3])):
            status = rng.choice(["approved"] * 7 + ["rejected", "expired"])
            quotes.append(f"({len(quotes) + 1}, {s}, 'P{p}', '{status}')")
    if rng.random() < 0.15:
        quotes.append(f"({len(quotes) + 1}, {s}, NULL, 'approved')")
for table, rows in (("suppliers", sups), ("quotes", quotes)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
