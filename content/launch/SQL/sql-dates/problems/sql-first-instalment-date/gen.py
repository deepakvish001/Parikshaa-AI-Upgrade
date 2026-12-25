# Args: seed loans month_end_percent. Prints INSERTs of loans, many paid out near a month end.
import datetime, random, sys
seed, n, pct = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2023, 1, 1)
rows = []
for i in range(1, n + 1):
    d = first + datetime.timedelta(days=rng.randrange(2200))
    if rng.random() * 100 < pct:
        d = (d.replace(day=1) + datetime.timedelta(days=32)).replace(day=1) - datetime.timedelta(days=rng.randint(1, 4))
    v = "NULL" if rng.random() < 0.05 else f"'{d.isoformat()}'"
    rows.append(f"({i}, 'Customer {rng.randrange(n):04d}', {v})")
for i in range(0, len(rows), 300):
    print("INSERT INTO loans VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
