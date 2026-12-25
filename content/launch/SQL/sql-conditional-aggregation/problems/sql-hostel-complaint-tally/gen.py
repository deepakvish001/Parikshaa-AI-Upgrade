# Args: seed complaints. Prints INSERTs for many complaints.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
statuses = ["'open'", "'in_progress'", "'closed'", "'closed'", "NULL"]
rows = []
for i in range(1, n + 1):
    block = rng.choice("ABCDEFGH")
    category = rng.choice(["water", "water", "fan", "wifi", "light", "door"])
    status = "'closed'" if block == "H" else rng.choice(statuses)
    rows.append(f"({i}, '{block}', '{category}', {status})")
for i in range(0, len(rows), 250):
    print("INSERT INTO complaints VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
