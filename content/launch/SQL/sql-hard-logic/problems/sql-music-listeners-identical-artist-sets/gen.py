# Args: seed listeners artists. Listeners draw artist sets from shared templates, some one artist short or long.
import random
import sys

seed, n, artists = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
templates = [rng.sample(range(1, artists + 1), rng.choice([1, 2, 3, 4, 5, 6])) for _ in range(n // 6)]
rows = []
for listener in rng.sample(range(1, 10 * n), n):
    chosen = list(rng.choice(templates))
    r = rng.random()
    if r < 0.12 and len(chosen) > 1:
        chosen.pop()
    elif r < 0.24:
        chosen.append(rng.randint(1, artists))
    for artist in chosen:
        for _ in range(rng.choice([1, 1, 2, 4])):
            rows.append((listener, artist, rng.choice([30000, 45000, 180000, 210000])))
    if rng.random() < 0.4:
        rows.append((listener, rng.randint(1, artists), rng.choice([0, 4000, 29999])))
    if rng.random() < 0.1:
        rows.append((listener, 'NULL', 200000))
rng.shuffle(rows)
values = [f"({i + 1}, {l}, {a}, {ms})" for i, (l, a, ms) in enumerate(rows)]
for i in range(0, len(values), 250):
    print("INSERT INTO plays VALUES\n" + ",\n".join(values[i:i + 250]) + ";")
