# Args: seed count low high. Prints INSERTs for a big race.
import random
import sys

seed, n, low, high = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aman", "Bhavna", "Chetan", "Divya", "Farhan", "Geeta", "Harsh", "Irfan", "Juhi", "Kiran"]
bibs = rng.sample(range(100, 100 + n * 3), n)
rows = [f"({i}, {b}, '{rng.choice(names)}', {rng.randint(low, high)})" for i, b in enumerate(bibs, 1)]
print("INSERT INTO finishers VALUES\n" + ",\n".join(rows) + ";")
