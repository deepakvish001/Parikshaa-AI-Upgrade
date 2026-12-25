# Args: seed users credits_per_user debits_per_user. Mixed expiries, some never, some same day.
import datetime
import random
import sys

seed, users, nc, nd = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 1, 1)


def day(n):
    return start + datetime.timedelta(days=n)


def insert(table, rows):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")


credits, debits = [], []
for u in range(1, users + 1):
    for _ in range(nc):
        on = rng.randint(0, 200)
        exp = "NULL" if rng.random() < 0.15 else f"'{day(on + rng.choice([3, 10, 30, 90]))}'"
        credits.append(f"({len(credits) + 1}, {u}, '{day(on)}', {rng.choice([20, 50, 100, 250])}, {exp})")
    for _ in range(nd):
        debits.append(f"({len(debits) + 1}, {u}, '{day(rng.randint(0, 220))}', {rng.randint(5, 180)})")
insert("credits", credits)
insert("debits", debits)
