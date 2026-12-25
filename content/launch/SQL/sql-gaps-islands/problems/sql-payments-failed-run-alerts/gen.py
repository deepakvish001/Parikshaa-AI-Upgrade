# Args: seed merchants txns_per_merchant. Payments with bursts of failures, pending rows and shared seconds.
import datetime
import random
import sys

seed, n, k = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO merchants VALUES\n" + ",\n".join(f"({m}, 'Shop {m}')" for m in range(1, n + 1)) + ";")
ids = list(range(1, n * k + 1))
rng.shuffle(ids)
rows = []
i = 0
for m in range(1, n + 1):
    now = datetime.datetime(2026, 12, 1)
    bad = 0.2
    for _ in range(k):
        now += datetime.timedelta(seconds=rng.choice([0, 1, 30, 600, 3600]))
        if rng.random() < 0.08:
            bad = rng.choice([0.1, 0.4, 0.9])
        roll = rng.random()
        status = "NULL" if roll < 0.07 else ("'failed'" if rng.random() < bad else "'success'")
        rows.append(f"({ids[i]}, {m}, '{now:%Y-%m-%d %H:%M:%S}', {rng.randint(0, 5000)}, {status})")
        i += 1
for j in range(0, len(rows), 300):
    print("INSERT INTO transactions VALUES\n" + ",\n".join(rows[j:j + 300]) + ";")
