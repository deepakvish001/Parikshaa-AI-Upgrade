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


labels = ['A', 'B', 'C', 'D', 'E', 'F', 'AA', 'BB', 'K', 'Z']
rows = []
for i in range(1, n + 1):
    seat = None if rng.random() < 0.05 else '%s-%d' % (rng.choice(labels), rng.randint(1, 99))
    rows.append((i, seat))
dump('tickets', rows)
