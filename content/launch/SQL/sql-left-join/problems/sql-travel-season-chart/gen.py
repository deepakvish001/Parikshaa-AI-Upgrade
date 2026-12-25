# Args: seed destinations months departures bookings.
import random
import sys

seed, nx, nm, nd, nb = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("destinations", [f"({i}, 'Place {i:02d}')" for i in range(1, nx + 1)])
months = [f"2026-{m:02d}" for m in range(1, nm + 1)]
put("report_months", [f"('{m}')" for m in months])
deps = []
for d in range(1, nd + 1):
    year = rng.choice([2025, 2026, 2026, 2026, 2026])
    month = rng.randint(1, 12)
    day = rng.choice([1, 2, 15, 28, 30, 31]) if month in (1, 3, 5, 7, 8, 10, 12) else rng.choice([1, 15, 28])
    deps.append(f"({d}, {rng.randint(1, max(1, nx - 1))}, '{year}-{month:02d}-{day:02d}')")
put("departures", deps)
books = []
for b in range(1, nb + 1):
    gone = "'2025-12-01'" if rng.random() < 0.25 else "NULL"
    books.append(f"({b}, {rng.randint(1, nd * 4 // 5)}, {rng.randint(1, 6)}, {gone})")
put("bookings", books)
