# Args: seed shows bookings. Prints INSERTs for shows and bookings with comma-separated seat lists.
import random
import sys

seed, ns, nb = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
films = ["Monsoon Line", "The Last Ferry", "Paper Kites", "Night Shift", "Mango Summer"]
shows = [f"({s}, '{rng.choice(films)}', {rng.choice([1500, 2000, 2500])})" for s in range(1, ns + 1)]
print("INSERT INTO shows VALUES\n" + ",\n".join(shows) + ";")
taken = {}
rows = []
for i in range(1, nb + 1):
    show = rng.randint(1, max(1, ns - 3))
    r = rng.random()
    if r < 0.04:
        seats = "NULL"
    elif r < 0.08:
        seats = "''"
    else:
        start = taken.get(show, 0)
        count = rng.randint(1, 6)
        taken[show] = start + count
        labels = [f"{'ABCDEFGHJK'[k // 100 % 10]}{k % 100 + 1}" for k in range(start, start + count)]
        seats = "'" + ",".join(labels) + "'"
    rows.append(f"({i}, {show}, {seats})")
for i in range(0, len(rows), 250):
    print("INSERT INTO bookings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
