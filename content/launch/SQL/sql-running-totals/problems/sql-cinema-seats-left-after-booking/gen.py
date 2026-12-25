# Args: seed shows bookings. Prints INSERTs: few dates, so many entries share a day.
import random
import sys

seed, shows, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO shows VALUES\n" + ",\n".join(
    f"({k}, 'Film {k}', {rng.randint(10, 60) * 10})" for k in range(1, shows + 1)) + ";")
ids = rng.sample(range(1, n + 1), n)
rows = []
for i in ids:
    seats = -rng.randint(1, 4) if rng.random() < 0.1 else rng.randint(1, 8)
    agent = rng.choice(["NULL", "NULL", "'QuickSeat'", "'TicketHub'"])
    rows.append(f"({i}, {rng.randint(1, shows)}, '2026-12-{rng.randint(10, 24):02d}', {seats}, {agent})")
for i in range(0, len(rows), 250):
    print("INSERT INTO bookings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
