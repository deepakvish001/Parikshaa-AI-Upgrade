# Args: seed meters areas. Prints meters with skewed area sizes, repeated readings and unread meters.
import random, sys
seed, n, a = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    area = f"Area {min(rng.randrange(a), rng.randrange(a)):02d}"
    units = "NULL" if rng.random() < 0.07 else str(rng.choice([0, rng.randrange(40, 120) * 5]))
    rows.append(f"('M{i:05d}', '{area}', {units})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO meters VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
