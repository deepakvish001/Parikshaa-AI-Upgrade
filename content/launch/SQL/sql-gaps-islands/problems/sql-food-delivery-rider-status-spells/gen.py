# Args: seed riders entries. Prints INSERTs: status pings with repeats, late uploads, same-second rewrites and NULLs.
import datetime
import random
import sys

seed, n, entries = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 12, 31, 20, 0, 0)
rows = []
for r in range(1, n + 1):
    at, status = first + datetime.timedelta(seconds=rng.randint(0, 3600)), "offline"
    for _ in range(entries):
        if rng.random() < 0.35:
            status = rng.choice(["online", "busy", "offline"])
        value = "NULL" if rng.random() < 0.04 else f"'{status}'"
        rows.append((r, at, value))
        if rng.random() < 0.05:
            rows.append((r, at, f"'{rng.choice(['online', 'busy', 'offline'])}'"))
        at += datetime.timedelta(seconds=rng.randint(30, 1800))
ids = list(range(1, len(rows) + 1))
for i in range(0, len(ids) - 6, 6):
    if rng.random() < 0.2:
        part = ids[i:i + 6]
        rng.shuffle(part)
        ids[i:i + 6] = part
out = [f"({ids[i]}, {r}, '{at:%Y-%m-%d %H:%M:%S}', {value})" for i, (r, at, value) in enumerate(rows)]
for i in range(0, len(out), 300):
    print("INSERT INTO rider_log VALUES\n" + ",\n".join(out[i:i + 300]) + ";")
