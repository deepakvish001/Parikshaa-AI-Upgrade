# Args: seed courses students. Prints INSERTs: a prerequisite graph with shared courses, attempts and requests.
import datetime
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(100, 100 + 5 * n), n)
print("INSERT INTO courses VALUES\n" + ",\n".join(f"({c}, 'Course {c}')" for c in ids) + ";")
rows = []
for k in range(1, n):
    lo = max(0, k - 10)
    for p in rng.sample(range(lo, k), min(k - lo, rng.choice([0, 1, 1, 2, 2, 3]))):
        rows.append(f"({ids[k]}, {ids[p]})")
print("INSERT INTO prerequisites VALUES\n" + ",\n".join(rows) + ";")
atts, reqs = [], []
day = datetime.date(2026, 1, 1)
for s in range(1, m + 1):
    for c in rng.sample(ids, n // 2):
        for t in range(rng.choice([1, 1, 2])):
            score = "NULL" if rng.random() < 0.08 else str(rng.choice([39, 40, 41, rng.randint(0, 100)]))
            atts.append(f"({len(atts) + 1}, {s}, {c}, {score}, '{day + datetime.timedelta(days=rng.randrange(300))}')")
    for c in rng.sample(ids, 3):
        reqs.append(f"({s}, {c})")
for i in range(0, len(atts), 300):
    print("INSERT INTO attempts VALUES\n" + ",\n".join(atts[i:i + 300]) + ";")
print("INSERT INTO enrol_requests VALUES\n" + ",\n".join(reqs) + ";")
