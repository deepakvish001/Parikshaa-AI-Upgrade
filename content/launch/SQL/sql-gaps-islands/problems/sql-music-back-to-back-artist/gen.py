# Args: seed listeners plays. Listening histories with repeats, unknown uploads and shared timestamps.
import datetime
import random
import sys

seed, n, k = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO listeners VALUES\n" + ",\n".join(f"({i}, 'User {i}')" for i in range(1, n + 1)) + ";")
print("INSERT INTO artists VALUES\n" + ",\n".join(f"({a}, 'Band {a % 9}')" for a in range(1, 13)) + ";")
tracks = [f"({t}, 'Track {t}', {(t - 1) // 4 + 1 if t <= 48 else 'NULL'})" for t in range(1, 53)]
print("INSERT INTO tracks VALUES\n" + ",\n".join(tracks) + ";")
ids = list(range(1, n * k + 1))
rng.shuffle(ids)
rows = []
i = 0
for u in range(1, n + 1):
    now = datetime.datetime(2026, 10, 1)
    artist = rng.randrange(13)
    for _ in range(k):
        now += datetime.timedelta(seconds=rng.choice([0, 180, 200, 240]))
        if rng.random() < 0.4:
            artist = rng.randrange(13)
        track = artist * 4 + rng.randint(1, 4)
        rows.append(f"({ids[i]}, {u}, {track}, '{now:%Y-%m-%d %H:%M:%S}')")
        i += 1
for j in range(0, len(rows), 300):
    print("INSERT INTO plays VALUES\n" + ",\n".join(rows[j:j + 300]) + ";")
