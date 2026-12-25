# Args: seed agents. Prints INSERTs: most bookings paid in parts, some short, pending, refunded or cancelled.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
agents = [f"({a}, 'Agent {a}')" for a in range(1, n + 1)]
bookings, payments = [], []
bid = pid = 0
for a in range(1, n + 1):
    careful = rng.random() < 0.55
    for _ in range(rng.choice([0, 1, 1, 2, 3, 4])):
        bid += 1
        price = rng.randrange(2, 20) * 500
        status = "cancelled" if rng.random() < 0.15 else "confirmed"
        bookings.append(f"({bid}, {a}, {price}, '{status}')")
        roll = rng.random()
        if careful or roll > 0.5:
            total = price + rng.choice([0, 0, 0, 500])
        elif roll > 0.3:
            total = price - 500
        elif roll > 0.2:
            total = 0
        else:
            total = price
        parts = []
        if total:
            first = rng.randrange(1, total + 1)
            parts = [(first, True), (total - first, rng.random() < (0.99 if careful else 0.85))]
        if rng.random() < 0.07:
            parts.append((-500, rng.random() < 0.7))
        if rng.random() < 0.1:
            parts.append((500, False))
        for amount, cleared in parts:
            if amount:
                pid += 1
                when = "'2026-04-%02d'" % rng.randint(1, 28) if cleared else "NULL"
                payments.append(f"({pid}, {bid}, {amount}, {when})")
for table, rows in [("agents", agents), ("bookings", bookings), ("payments", payments)]:
    print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows) + ";")
