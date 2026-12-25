# Args: seed skus days. Prints INSERTs, seeded.
import datetime
import random
import sys


def emit(table, rows):
    def v(x):
        return "NULL" if x is None else "'%s'" % x if isinstance(x, str) else str(x)

    for i in range(0, len(rows), 300):
        print("INSERT INTO %s VALUES\n" % table + ",\n".join("(" + ", ".join(v(c) for c in r) + ")" for r in rows[i:i + 300]) + ";")


seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.date(2026, 1, 1)
rows = []
for k in range(n):
    for d in range(days):
        if rng.random() < 0.15:
            continue
        day = (first + datetime.timedelta(days=d)).isoformat()
        for _ in range(rng.randint(1, 3)):
            units = None if rng.random() < 0.05 else rng.randint(-3, 20) + d // 12
            rows.append(("SKU-%02d" % k, day, units))
rng.shuffle(rows)
emit("picks", [(i,) + r for i, r in enumerate(rows, 1)])
