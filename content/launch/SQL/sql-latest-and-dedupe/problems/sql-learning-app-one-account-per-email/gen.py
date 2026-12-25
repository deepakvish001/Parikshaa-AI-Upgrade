# Args: seed people signups. Prints INSERTs with messy emails and imported old rows.
import random
import sys

seed, people, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def messy(k):
    e = f"user{k}@mail.com"
    if rng.random() < 0.3:
        e = e.capitalize() if rng.random() < 0.5 else e.upper()
    return " " * (rng.random() < 0.15) + e + " " * (rng.random() < 0.15)


rows = []
for i in range(1, m + 1):
    r = rng.random()
    email = "NULL" if r < 0.03 else "'  '" if r < 0.05 else f"'{messy(rng.randint(1, people))}'"
    verified = rng.choice(["0", "0", "0", "NULL", "1"])
    created = f"2026-{rng.randint(1, 3):02d}-{rng.randint(1, 28):02d} {rng.randint(0, 23):02d}:00:00"
    rows.append(f"({i}, {email}, 'Name {i}', {verified}, '{created}')")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO signups VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
