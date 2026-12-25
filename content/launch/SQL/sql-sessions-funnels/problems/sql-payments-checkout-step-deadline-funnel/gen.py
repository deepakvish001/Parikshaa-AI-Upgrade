# Args: seed checkouts window. Prints INSERTs: checkouts with retried and late funnel steps.
import datetime
import random
import sys

seed, n, window = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 8, 1)
checkouts, events = [], []
for c in range(1, n + 1):
    m = rng.choice(["'upi'", "'card'", "'wallet'", "'netbanking'", "NULL"])
    checkouts.append(f"({c}, {m})")
    at = first + datetime.timedelta(seconds=rng.randint(0, 2000000))
    for step in ("start", "details", "otp", "paid"):
        times = [at]
        for _ in range(rng.choice([0, 0, 0, 1, 2])):
            times.append(times[-1] + datetime.timedelta(seconds=rng.randint(30, 500)))
        for t in times:
            events.append((c, step, t))
        gap = rng.choice([20, 60, 180, window * 60 - 1, window * 60, window * 60 + 1, window * 90])
        at = rng.choice(times) + datetime.timedelta(seconds=gap)
        if rng.random() < 0.12:
            break
rng.shuffle(events)
rows = [f"({i}, {c}, '{s}', '{t:%Y-%m-%d %H:%M:%S}')" for i, (c, s, t) in enumerate(events, 1)]
print(f"INSERT INTO funnel_settings VALUES ({window});")
print("INSERT INTO checkouts VALUES\n" + ",\n".join(checkouts) + ";")
for i in range(0, len(rows), 300):
    print("INSERT INTO checkout_events VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
