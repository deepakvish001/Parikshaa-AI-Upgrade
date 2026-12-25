# Args: seed sims max_calls. Prints INSERTs, seeded.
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
base = datetime.datetime(2026, 11, 1)
towers = ["T%d" % i for i in range(1, 21)]
rows = []
for s in range(n):
    t = base
    for _ in range(rng.randint(1, m)):
        t += datetime.timedelta(seconds=rng.choice([0, 30, 60, 300, 900]))
        length = rng.choice([0, 0, 30, 60, 120, 600, -60])
        if rng.random() < 0.02:
            length = 7200
        tower = rng.choice(towers) if rng.random() > 0.05 else rng.choice([None, "X1"])
        row = ("SIM%04d" % s, tower, t.strftime("%Y-%m-%d %H:%M:%S"), (t + datetime.timedelta(seconds=length)).strftime("%Y-%m-%d %H:%M:%S"))
        rows.append(row)
        if rng.random() < 0.04:
            rows.append(row)
        if length > 0 and rng.random() < 0.8:
            t += datetime.timedelta(seconds=length)
rng.shuffle(rows)
emit("towers", [(x, "City " + x) for x in towers])
emit("calls", [(i,) + r for i, r in enumerate(rows, 1)])
