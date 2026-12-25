# Args: seed lines. Builds a store register, then a statement with dropped, changed and repeated lines.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)


def line():
    q = None if rng.random() < 0.05 else rng.choice([5, 10, 12, 20, 25, 50])
    return (rng.randint(1, 6), f"CH-{rng.randint(1, n // 3)}", q)


store = [line() for _ in range(n)]
store += rng.sample(store, n // 10)
statement = []
for s, c, q in store:
    r = rng.random()
    if r < 0.04:
        continue
    if r < 0.08:
        q = rng.choice([5, 10, None])
    if r > 0.96:
        statement.append((s, c, q))
    if 0.90 < r <= 0.93:
        s = s % 6 + 1
    statement.append((s, c, q))
statement += [line() for _ in range(n // 20)]
rng.shuffle(statement)


def put(table, rows):
    vals = [f"({k}, {s}, '{c}', {'NULL' if q is None else q})" for k, (s, c, q) in enumerate(rows, 1)]
    for i in range(0, len(vals), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(vals[i:i + 250]) + ";")


put("store_register", store)
put("supplier_statement", statement)
