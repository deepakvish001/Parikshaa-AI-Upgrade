# Args: seed shows films. Prints INSERTs for screenings over two years.
import datetime, random, sys
seed, n, films = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2025, 1, 1)
rows = []
for i in range(1, n + 1):
    f = rng.randrange(films)
    d = first + datetime.timedelta(days=rng.randrange(730))
    if f % 7 == 0:
        while d.weekday() >= 5:
            d += datetime.timedelta(days=1)
    t = "NULL" if f % 11 == 0 or rng.random() < 0.05 else str(rng.randint(0, 240))
    rows.append(f"({i}, 'Film {f:03d}', '{d.isoformat()}', {t})")
for i in range(0, len(rows), 300):
    print("INSERT INTO screenings VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
