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


rows = []
for i in range(1, n + 1):
    code = 'ND%02d' % rng.randint(1, 30)
    if rng.random() < 0.5:
        code = code.lower()
    code = ' ' * rng.choice([0, 0, 0, 1, 2]) + code + ' ' * rng.choice([0, 0, 0, 1])
    r = rng.random()
    if r < 0.04:
        code = None
    elif r < 0.08:
        code = rng.choice(['', '  '])
    rows.append((i, code, 100 * rng.randint(0, 500)))
dump('slips', rows)
