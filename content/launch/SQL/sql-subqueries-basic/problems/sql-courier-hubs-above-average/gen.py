# Args: seed hubs parcels. Prints INSERTs. Some hubs stay empty, some parcels are on the road.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO hubs VALUES\n" + ",\n".join(f"({i}, 'Hub {i % 50}')" for i in range(1, n + 1)) + ";")
# fill the busy part of the network: every used hub gets 6 to 14 parcels, a quarter get none
loads = [0 if i % 4 == 0 else rng.randint(6, 14) for i in range(1, n + 1)]
spots = [i for i, k in enumerate(loads, 1) for _ in range(k)]
spots += ["NULL"] * max(m - len(spots), n * 3)
rng.shuffle(spots)
rows = [f"({j}, {h})" for j, h in enumerate(spots, 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO parcels VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
