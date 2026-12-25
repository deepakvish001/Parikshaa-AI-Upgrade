# Args: seed rows years stations. Prints INSERTs of rain readings from 2023-01-01.
import datetime, random, sys
seed, n, years, st = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2023, 1, 1)
rows = []
for i in range(1, n + 1):
    d = first + datetime.timedelta(days=rng.randrange(365 * years))
    wet = d.month in (6, 7, 8, 9)
    if (d.year * 12 + d.month) % 17 == 0 or rng.random() < 0.06:
        v = "NULL"
    elif rng.random() < (0.3 if wet else 0.85):
        v = "0"
    else:
        v = str(rng.randint(1, 180 if wet else 30))
    rows.append(f"({i}, 'Station {rng.randrange(st):02d}', '{d.isoformat()}', {v})")
for i in range(0, len(rows), 300):
    print("INSERT INTO readings VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
