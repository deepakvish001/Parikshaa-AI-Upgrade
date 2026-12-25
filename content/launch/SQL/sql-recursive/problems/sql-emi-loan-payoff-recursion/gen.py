# Args: seed loans. Every loan that can close does so within 600 months.
import random, sys
seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    p = 0 if rng.random() < 0.03 else rng.randint(100000, 9000000)
    r = rng.choice([0, 75, 100, 125, 150, 200, 299])
    first = (p * r + 5000) // 10000
    if p and r and rng.random() < 0.05:
        emi = max(1, first - rng.choice([0, 1, 500]))
    else:
        emi = first + p // rng.randint(4, 30) + rng.randint(1, 99)
    y, m = rng.choice([2026, 2027, 2028]), rng.randint(1, 12)
    d = rng.choice([1, 5, 15, 28, 29, 30, 31])
    days = [31, 29 if y % 4 == 0 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
    due = 'NULL' if rng.random() < 0.05 else f"'{y}-{m:02d}-{min(d, days):02d}'"
    rows.append(f"({i * 3}, 'Borrower {rng.randint(1, 90)}', {p}, {r}, {emi}, {due})")
print("INSERT INTO loans VALUES\n" + ",\n".join(rows) + ";")
