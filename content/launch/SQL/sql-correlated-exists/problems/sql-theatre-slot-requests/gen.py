# Args: seed bookings requests. Prints INSERTs for a busy theatre block.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def slot(i):
    theatre = f"OT-{rng.randint(1, 5)}"
    day = f"2026-12-{rng.randint(1, 28):02d}"
    a = rng.randrange(16, 36)
    b = a + rng.choice([1, 2, 3, 4])
    hm = lambda t: f"{t // 2:02d}:{30 * (t % 2):02d}"
    return f"{i}, '{theatre}', '{day}', '{hm(a)}', '{hm(b)}'"


books = []
for i in range(1, n + 1):
    status = rng.choice(["'confirmed'", "'confirmed'", "'confirmed'", "'cancelled'", "NULL"])
    books.append(f"({slot(i)}, {status})")
reqs = [f"({slot(i)})" for i in range(1, m + 1)]
TABLES = (("bookings", books), ("requests", reqs))
for table, rows in TABLES:
    for k in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[k:k + 250]) + ";")
