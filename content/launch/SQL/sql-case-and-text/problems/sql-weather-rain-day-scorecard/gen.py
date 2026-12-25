# Args: seed rows. Prints INSERTs.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
def v(x):
    return 'NULL' if x is None else str(x) if isinstance(x, int) else "'" + x + "'"


def dump(table, rows):
    for i in range(0, len(rows), 250):
        print('INSERT INTO ' + table + ' VALUES ' + ', '.join('(' + ', '.join(map(v, r)) + ')' for r in rows[i:i + 250]) + ';')


import datetime

dump('stations', [(i, 'Station-%02d' % i) for i in range(1, 41)])
start = datetime.date(2026, 6, 1)
keys = [(s, d) for s in range(1, 36) for d in range(122)]
rows = []
for s, d in rng.sample(keys, n):
    mm = rng.choice([None, 0, 0, 1, 63, 64, rng.randint(1, 63), rng.randint(64, 250)])
    rows.append((s, str(start + datetime.timedelta(days=d)), mm))
dump('readings', rows)
