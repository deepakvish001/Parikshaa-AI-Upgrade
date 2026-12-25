# Args: seed genres listeners. Prints INSERTs, seeded.
import datetime
import random
import sys


def emit(table, rows):
    def v(x):
        return "NULL" if x is None else "'%s'" % x if isinstance(x, str) else str(x)

    for i in range(0, len(rows), 300):
        print("INSERT INTO %s VALUES\n" % table + ",\n".join("(" + ", ".join(v(c) for c in r) + ")" for r in rows[i:i + 300]) + ";")


seed, g, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
tracks = [(i, None if i % 17 == 0 else "Genre %02d" % (i % g)) for i in range(1, g * 6 + 1)]
tracks.append((g * 6 + 1, "Unplayed"))
plays = []
for k in range(n):
    for _ in range(rng.randint(1, 12)):
        seconds = None if rng.random() < 0.04 else rng.choice([0, 30, 60, 90, 180, 200, rng.randint(1, 240)])
        if k % 29 == 0 and seconds is not None:
            seconds *= 40
        plays.append((len(plays) + 1, "listener%04d" % k, rng.randint(1, g * 6), seconds))
emit("tracks", tracks)
emit("plays", plays)
