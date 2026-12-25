# Args: seed accounts txns_per_account. Prints INSERTs for passbook, uploaded in shuffled order.
import datetime
import random
import sys

seed, accounts, per = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for a in range(1, accounts + 1):
    bal = rng.randrange(1000, 9000, 100)
    when = datetime.datetime(2025, 9, 1, 9, 0) + datetime.timedelta(days=rng.randint(0, 40))
    for _ in range(rng.randint(1, per)):
        amt = rng.choice([-1, 1]) * rng.randrange(100, 2000, 50)
        bal += amt
        memo = "NULL" if rng.random() < 0.7 else "'UPI'"
        rows.append((f"ACC{a:04d}", when.strftime("%Y-%m-%d"), when.strftime("%H:%M"), amt, bal, memo))
        when += datetime.timedelta(days=rng.choice([0, 0, 3, 9, 20, 45]), minutes=rng.randint(1, 40))
rng.shuffle(rows)
out = [f"({i}, '{r[0]}', '{r[1]}', '{r[2]}', {r[3]}, {r[4]}, {r[5]})" for i, r in enumerate(rows, 1)]
for i in range(0, len(out), 300):
    print("INSERT INTO passbook VALUES\n" + ",\n".join(out[i:i + 300]) + ";")
