# Args: seed rows. Entries across many events.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
table = "entries"
students = ["Asha", "Bala", "Charu", "Dev", "Esha", "Faiz", "Gita", "Hari"]
events = ["Relay", "100m", "Long jump", "Shot put", "Rope skipping", "Sack race", "High jump", "Tug of war"]
rows = [f"({i}, '{rng.choice(students)}', '{rng.choice(events)}')" for i in range(1, n + 1)]
for i in range(0, len(rows), 200):
    print("INSERT INTO " + table + " VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
