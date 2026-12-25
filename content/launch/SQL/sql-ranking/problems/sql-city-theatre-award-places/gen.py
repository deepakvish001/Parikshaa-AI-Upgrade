# Args: seed theatres cities. Prints theatres, shows with round numbers (many money ties) and reviews.
import random, sys
seed, n, c = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
theatres, shows, reviews = [], [], []
for i in range(1, n + 1):
    theatres.append(f"({i}, 'Talkies {i:04d}', 'City {rng.randrange(c):02d}')")
    for _ in range(rng.choice([0, 1, 1, 2, 2, 3, 4])):
        shows.append(f"({len(shows) + 1}, {i}, {rng.choice([0, 50, 100, 100, 200])}, {rng.choice([100, 200])})")
    for _ in range(rng.choice([0, 0, 1, 2, 3, 5])):
        stars = "NULL" if rng.random() < 0.1 else str(rng.randint(3, 5))
        reviews.append(f"({len(reviews) + 1}, {i}, {stars})")
for t, rows in (("theatres", theatres), ("shows", shows), ("reviews", reviews)):
    rng.shuffle(rows)
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {t} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
