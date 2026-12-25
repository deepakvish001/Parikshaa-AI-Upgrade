# Args: seed orders. Mostly clean payment histories, with every kind of mistake mixed in.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
events = []
for order in rng.sample(range(1000, 1000 + 5 * n), n):
    t = rng.randint(0, 20000) * 60
    total = rng.choice([10000, 25000, 49900, 100000])
    plan = [('auth', total, 'success')]
    if rng.random() < 0.1:
        plan.append(('capture', total, 'failed'))
    if rng.random() < 0.07:
        plan.append(('refund', total // 2, 'success'))
    plan.append(('capture', total, 'success'))
    if rng.random() < 0.07:
        plan.append(('capture', total, rng.choice(['success', 'success', 'failed'])))
    for _ in range(rng.choice([0, 0, 1, 2, 3])):
        amount = rng.choice([total // 2, total // 4, total // 4, total, None])
        plan.append(('refund', amount, rng.choice(['success', 'success', 'success', 'failed'])))
    for kind, amount, status in plan:
        t += rng.choice([0, 30, 600, 86400])
        events.append((t, order, kind, amount, status))
events.sort(key=lambda e: e[0])
ids = list(range(1, len(events) + 1))
rows = []
for i, (t, order, kind, amount, status) in zip(ids, events):
    stamp = f"datetime('2026-03-01', '+{t} seconds')"
    rows.append(f"({i}, {order}, '{kind}', {'NULL' if amount is None else amount}, '{status}', {stamp})")
rng.shuffle(rows)
for i in range(0, len(rows), 250):
    print("INSERT INTO payment_events VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
