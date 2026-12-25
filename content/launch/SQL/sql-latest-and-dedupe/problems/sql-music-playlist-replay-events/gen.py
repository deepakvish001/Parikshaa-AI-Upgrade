# Args: seed playlists events. Prints INSERTs: a busy log with repeats, tops and a few clears.
import random
import sys

seed, lists, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, m + 1):
    action = rng.choices(["add", "remove", "top", "clear"], weights=[55, 22, 22, 1])[0]
    song = "NULL" if action == "clear" else str(rng.randint(1, 15))
    rows.append(f"({i}, {rng.randint(1, lists)}, '{action}', {song})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO events VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
