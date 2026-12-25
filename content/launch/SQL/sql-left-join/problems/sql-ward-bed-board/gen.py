# Args: seed wards beds stays. Each bed gets a history of old stays and at most one open one.
import random
import sys

seed, w, b, s = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Omar", "Priya", "Rohit", "Sunita", "Tanvi", "Umesh"]
print("INSERT INTO wards VALUES\n" + ",\n".join(f"({i}, 'Ward {rng.choice('ABCDEF')}')" for i in range(1, w + 1)) + ";")
beds = [(i, rng.randint(1, max(1, w - w // 6))) for i in range(1, b + 1)]
print("INSERT INTO beds VALUES\n" + ",\n".join(f"({i}, {x})" for i, x in beds) + ";")
rows = []
open_beds = set()
for k in range(1, s + 1):
    bed = rng.randint(1, max(1, b - b // 7))
    if bed not in open_beds and rng.random() < 0.3:
        open_beds.add(bed)
        gone = "NULL"
    else:
        gone = f"'2026-{rng.randint(1, 11):02d}-{rng.randint(1, 28):02d}'"
    rows.append(f"({k}, {bed}, '{rng.choice(names)}', {gone})")
for i in range(0, len(rows), 250):
    print("INSERT INTO stays VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
