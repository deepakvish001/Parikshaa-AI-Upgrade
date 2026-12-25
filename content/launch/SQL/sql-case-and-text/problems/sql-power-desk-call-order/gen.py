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
    status = rng.choice(['disconnect', 'overdue', 'due', 'paid', 'paid', None])
    rows.append((i, 'EB-%d' % rng.randint(100, 999), status, 50 * rng.randint(0, 60)))
dump('bills', rows)
