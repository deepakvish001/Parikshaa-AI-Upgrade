# Args: seed entries. Prints INSERTs: two nearly equal lists with changed seats, missing rows, NULL seats and repeats.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def seat():
    return "NULL" if rng.random() < 0.12 else f"'{rng.randint(1, 30)}{rng.choice('ABCDEF')}'"


agency, airline = [], []
for _ in range(n):
    ref = f"'R{rng.randint(1, max(2, n // 4)):03d}'"
    row = (ref, seat())
    roll = rng.random()
    if roll < 0.08:
        agency.append(row)
    elif roll < 0.16:
        airline.append(row)
    elif roll < 0.24:
        agency.append(row)
        airline.append((ref, seat()))
    else:
        agency.append(row)
        airline.append(row)
    if rng.random() < 0.08:
        (agency if rng.random() < 0.5 else airline).append(row)
rng.shuffle(airline)
for table, rows in [("agency_list", agency), ("airline_list", airline)]:
    print(f"INSERT INTO {table} VALUES\n" + ",\n".join(f"({r}, {s})" for r, s in rows) + ";")
