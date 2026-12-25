# Args: seed accounts entries. Prints INSERTs: a quarter of dates, ids out of date order.
import random
import sys

seed, accounts, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in rng.sample(range(1, n + 1), n):
    date = f"2026-{rng.randint(10, 12)}-{rng.randint(1, 28):02d}"
    kind = rng.choice(["credit", "debit"])
    remark = rng.choice(["NULL", "NULL", "'upi'", "'atm'"])
    rows.append(f"({i}, 'SB-{100 + rng.randint(1, accounts)}', '{date}', '{kind}', {rng.randint(0, 100) * 50}, {remark})")
for i in range(0, len(rows), 250):
    print("INSERT INTO entries VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
