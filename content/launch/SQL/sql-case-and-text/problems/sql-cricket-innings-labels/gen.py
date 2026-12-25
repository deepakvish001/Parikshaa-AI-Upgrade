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


names = ['Arjun', 'Meera', 'Kabir', 'Zoya', 'Ira', 'Dev', 'Sana', 'Vivaan', 'Tara', 'Nikhil']
rows = []
for i in range(1, n + 1):
    runs = rng.choice([None, 0, 49, 50, 99, 100, rng.randint(1, 160), rng.randint(1, 60)])
    rows.append((i, rng.choice(names), runs, 0 if runs is None else rng.randint(0, 1)))
rng.shuffle(rows)
dump('innings', rows)
