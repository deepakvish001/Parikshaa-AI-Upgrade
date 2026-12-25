# Args: seed cities packages bookings. Prices repeat, routes revisit cities.
import random
import sys

seed, nc, np_, nb = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("cities", [f"({i}, 'City {i}', 'Country {rng.randint(1, max(3, nc // 6))}')" for i in range(1, nc + 1)])
stops = []
for p in range(1, np_ + 1):
    for n in range(1, rng.randint(1, 5) + 1):
        stops.append(f"({p}, {n}, {rng.randint(1, nc)})")
put("package_stops", stops)
books = []
for b in range(1, nb + 1):
    amount = "NULL" if rng.random() < 0.05 else rng.choice([15000, 18000, 22000, 30000])
    status = "cancelled" if rng.random() < 0.2 else "confirmed"
    books.append(f"({b}, {rng.randint(1, np_ + 2)}, {amount}, '{status}')")
put("bookings", books)
