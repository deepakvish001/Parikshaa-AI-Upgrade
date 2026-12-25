# Args: seed floors. Prints INSERTs; small numbers give close and equal ratios.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
places = [("ABCDEFGHIJ"[i % 10], i // 10) for i in range(n)]
rng.shuffle(places)
rows = [f"({i}, '{b}', {f}, {rng.randint(0, 40)}, {rng.randint(1, 6)})" for i, (b, f) in enumerate(places, 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO floors VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
