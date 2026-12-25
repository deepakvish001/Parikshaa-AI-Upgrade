# Args: seed packages. Prints INSERTs: routes drawn from a small pool of cities, shuffled, some repeated, some empty.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
pool = ["Agra", "Bhuj", "Coorg", "Diu", "Ellora", "Gaya", "Hampi"]
packages = [f"({p}, 'Route {p}')" for p in range(1, n + 1)]
stops = []
for p in range(1, n + 1):
    if rng.random() < 0.08:
        continue
    route = rng.sample(pool[:5] if rng.random() < 0.6 else pool, rng.choice([1, 2, 2, 3]))
    route += [rng.choice(route) for _ in range(rng.choice([0, 0, 1, 2]))]
    rng.shuffle(route)
    stops += [(p, city) for city in route]
ids = rng.sample(range(1, 5 * len(stops) + 1), len(stops))
rows = [f"({i}, {p}, '{c}')" for i, (p, c) in zip(ids, stops)]
print("INSERT INTO packages VALUES\n" + ",\n".join(packages) + ";")
print("INSERT INTO package_stops VALUES\n" + ",\n".join(rows) + ";")
