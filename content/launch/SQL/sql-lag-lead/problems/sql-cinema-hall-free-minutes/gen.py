# Args: seed screens rows. Prints INSERTs: crowded timetables with overlaps, cancellations and unknown runtimes.
import random
import sys

seed, screens, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    when = f"2026-{rng.choice([10, 11, 12])}-{rng.randint(1, 28):02d} {rng.choice(range(8, 24)):02d}:{rng.choice([0, 10, 30, 45]):02d}"
    runtime = "NULL" if rng.random() < 0.06 else str(rng.randint(8, 18) * 10)
    status = "cancelled" if rng.random() < 0.12 else "on"
    rows.append(f"({i}, {rng.randint(1, screens)}, '{when}', {runtime}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO shows VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
