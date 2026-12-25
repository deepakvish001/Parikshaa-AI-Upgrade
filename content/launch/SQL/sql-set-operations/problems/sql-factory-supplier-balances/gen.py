# Args: seed suppliers entries. Amounts come from a short list, so repeats are common.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
words = ["Steel", "Castings", "Tools", "Forge", "Seals", "Alloys", "Wires", "Dies"]
ids = rng.sample(range(100, 100 + 5 * n), n)
quiet = set(ids[: max(2, n // 10)])
busy = [i for i in ids if i not in quiet]
print("INSERT INTO suppliers VALUES\n" + ",\n".join(f"({i}, 'Unit {rng.choice(words)}')" for i in ids) + ";")
amounts = [500, 750, 1000, 1200, 2500, 4000, -500]


def date():
    return f"2028-{rng.randint(1, 3):02d}-{rng.randint(1, 28):02d}"


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("material_bills", [f"({k}, {rng.choice(busy)}, '{date()}', {rng.choice(amounts)})" for k in range(1, m + 1)])
put("job_work_bills", [f"({k}, {rng.choice(busy)}, '{date()}', {'NULL' if rng.random() < 0.15 else rng.choice(amounts[:4])})" for k in range(1, m // 2 + 1)])
put("payments", [f"({k}, {rng.choice(busy)}, '{date()}', {rng.choice(amounts[:6])})" for k in range(1, m // 2 + 1)])
