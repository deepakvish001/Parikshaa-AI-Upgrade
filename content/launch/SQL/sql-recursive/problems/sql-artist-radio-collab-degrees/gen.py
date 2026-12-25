# Args: seed artists max_degree. Many small collaborations, some unreleased, some double roles.
import random, sys
seed, n, mx = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
artists = [f"({a}, 'Artist {rng.randint(1, 60)}')" for a in ids]
tracks, credits = [], []
for t in range(1, int(n * 1.3) + 1):
    rel = 'NULL' if rng.random() < 0.1 else f"'2026-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}'"
    tracks.append(f"({t}, 'Track {t}', {rel})")
    k = rng.randrange(n)
    crew = {ids[k]}
    for _ in range(rng.choice([0, 1, 1, 1, 2])):
        crew.add(ids[min(n - 1, max(0, k + rng.randint(-12, 12)))] if rng.random() < 0.95 else rng.choice(ids))
    for a in sorted(crew):
        credits.append(f"({t}, {a}, 'singer')")
        if rng.random() < 0.15:
            credits.append(f"({t}, {a}, 'composer')")
for name, rows in (('artists', artists), ('tracks', tracks), ('credits', credits)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
print(f"INSERT INTO radio_seed VALUES ({ids[n // 2]}, {mx});")
