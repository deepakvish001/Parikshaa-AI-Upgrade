# Args: seed bills unpaid_percent. Prints INSERTs of electricity bills due before the report date.
import datetime, random, sys
seed, n, unpaid = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
report = datetime.date(2026, 4, 15)
rows = []
for i in range(1, n + 1):
    due = report - datetime.timedelta(days=rng.randrange(0, 500))
    if rng.random() * 100 < unpaid:
        paid = "NULL"
    else:
        p = min(report, due + datetime.timedelta(days=rng.choice([-5, 0, 3, 6, 7, 8, 9, 15, 31, 40])))
        paid = f"'{p.isoformat()}'"
    rows.append(f"({i}, 'MH-{rng.randrange(1000, 1000 + n // 6 + 1)}', '{due.isoformat()}', {paid})")
for i in range(0, len(rows), 300):
    print("INSERT INTO bills VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
