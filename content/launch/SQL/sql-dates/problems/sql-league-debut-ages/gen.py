# Args: seed players matches. Prints players (some blank birth dates, namesakes) and appearances.
import datetime, random, sys
seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2025, 1, 1)
dates = sorted(first + datetime.timedelta(days=rng.randrange(1100)) for _ in range(m))
players, apps = [], []
for i in range(1, n + 1):
    played = rng.sample(range(m), rng.randint(0, 6))
    debut = dates[min(played)] if played else first
    born = datetime.date(debut.year - rng.randint(13, 40), rng.randint(1, 12), rng.randint(1, 28))
    r = rng.random()
    if r < 0.15 and (debut.month, debut.day) != (2, 29):
        born = datetime.date(debut.year - rng.randint(13, 30), debut.month, debut.day)
    b = "NULL" if r > 0.95 else f"'{born.isoformat()}'"
    players.append(f"({i}, 'Player {rng.randrange(max(2, n * 3 // 4)):03d}', {b})")
    apps += [f"({k + 1}, {i}, '{dates[k].isoformat()}')" for k in played]
rng.shuffle(apps)
for t, rows in (("players", players), ("appearances", apps)):
    for i in range(0, len(rows), 300):
        print(f"INSERT INTO {t} VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
