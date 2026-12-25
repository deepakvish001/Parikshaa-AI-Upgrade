# Args: seed travellers trips tickets. Small clubs keep travelling together.
import random
import sys

seed, people, trips, tickets = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Asha", "Bilal", "Chetan", "Divya", "Esha", "Farid", "Gita", "Harsh"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("travellers", [f"({i}, '{rng.choice(names)}')" for i in range(1, people + 1)])
rows = []
for b in range(1, tickets + 1):
    trip = rng.randint(1, trips)
    club = (trip % 7) * 5
    person = (club + rng.randint(0, 4)) % people + 1 if rng.random() < 0.6 else rng.randint(1, people)
    gone = "'2026-01-01'" if rng.random() < 0.15 else "NULL"
    rows.append(f"({b}, {trip}, {person}, {gone})")
put("trip_members", rows)
