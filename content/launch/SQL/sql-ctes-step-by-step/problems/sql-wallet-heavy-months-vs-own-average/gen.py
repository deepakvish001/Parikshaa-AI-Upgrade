# Args: seed. Prints a few thousand wallet payments by 150 users over two years.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
rows = []
for i in range(1, 6001):
    u = rng.randint(1, 150)
    y = rng.choice([2025, 2026])
    m = rng.randint(1, 12) if u % 3 else rng.randint(1, 3)
    amount = rng.randint(1, 40) * 25
    status = rng.choice(["success"] * 8 + ["failed", "refunded"])
    note = "NULL" if rng.random() < 0.5 else "'bill'"
    rows.append("(%d,%d,'%d-%02d-%02d %02d:%02d:00',%d,'%s',%s)" % (i, u, y, m, rng.randint(1, 28), rng.randint(0, 23), rng.randint(0, 59), amount, status, note))
for i in range(0, len(rows), 250):
    print("INSERT INTO payments VALUES " + ",".join(rows[i:i + 250]) + ";")
