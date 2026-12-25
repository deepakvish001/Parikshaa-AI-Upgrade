# Args: seed docks max_parcels. Prints INSERTs, seeded.
import datetime
import random
import sys


def emit(table, rows):
    def v(x):
        return "NULL" if x is None else "'%s'" % x if isinstance(x, str) else str(x)

    for i in range(0, len(rows), 300):
        print("INSERT INTO %s VALUES\n" % table + ",\n".join("(" + ", ".join(v(c) for c in r) + ")" for r in rows[i:i + 300]) + ";")


seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.datetime(2026, 11, 1)
docks = [("D%02d" % k, rng.choice([100, 250, 500])) for k in range(1, n + 1)]
rows = []
for dock, cap in docks:
    t = start
    for _ in range(rng.randint(m // 2, m)):
        if rng.random() > 0.1:
            t += datetime.timedelta(minutes=rng.randint(1, 20))
        r = rng.random()
        w = None if r < 0.04 else cap + rng.randint(1, 30) if r < 0.07 else cap if r < 0.09 else rng.randint(0, cap * 2 // 3)
        rows.append((dock, t.strftime("%Y-%m-%d %H:%M"), w))
rng.shuffle(rows)
emit("docks", docks)
emit("parcels", [(i,) + r for i, r in enumerate(rows, 1)])
