# Args: seed. Prints listeners in a few countries and thousands of plays, with repeats, skips and repeated titles.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
countries = ["IN", "BR", "JP", "KE", "DE", "MX"]
users = ["(%d,%s)" % (u, "NULL" if rng.random() < 0.05 else repr(rng.choice(countries))) for u in range(1, 401)]
songs = ["(%d,'Track %02d')" % (s, s % 45) for s in range(1, 61)]
print("INSERT INTO users VALUES " + ",".join(users) + ";")
print("INSERT INTO songs VALUES " + ",".join(songs) + ";")
rows = []
for i in range(1, 6001):
    user = rng.randint(1, 400) if rng.random() < 0.8 else rng.randint(1, 15)
    song = min(rng.randint(1, 60), rng.randint(1, 60))
    secs = rng.choice([5, 29, 30, 30, 90, 180, 200, None])
    rows.append("(%d,%d,%d,%s)" % (i, user, song, "NULL" if secs is None else secs))
for i in range(0, len(rows), 250):
    print("INSERT INTO plays VALUES " + ",".join(rows[i:i + 250]) + ";")
