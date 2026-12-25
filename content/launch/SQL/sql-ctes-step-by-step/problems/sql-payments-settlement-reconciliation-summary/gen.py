# Args: seed merchants days sales. Sales, part refunds on later days, payouts that are mostly right, some split, missing or wrong.
import random
import sys
from datetime import date, timedelta

seed, nm, nd, ns = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = date(2026, 1, 25)
txns, refunds, expected = [], [], {}
for i in range(1, ns + 1):
    m, d = rng.randint(1, nm), rng.randrange(nd)
    amount = rng.choice([100, 250, 500, rng.randint(1, 5000)])
    ok = rng.random() < 0.9
    txns.append(f"({i}, {m}, '{start + timedelta(d)}', {amount}, '{'success' if ok else 'failed'}')")
    if not ok:
        continue
    expected[(m, d)] = expected.get((m, d), 0) + amount
    if rng.random() < 0.12:
        later = d + rng.choice([0, 0, 1, 3, 9])
        part = amount if rng.random() < 0.5 else max(1, amount // 2)
        for piece in ([part] if part < 2 or rng.random() < 0.7 else [part // 2, part - part // 2]):
            refunds.append(f"({len(refunds) + 1}, {i}, '{start + timedelta(later)}', {piece})")
            expected[(m, later)] = expected.get((m, later), 0) - piece
pays = []
def pay(m, d, amount):
    pays.append(f"({len(pays) + 1}, {m}, '{start + timedelta(d)}', {amount})")
for (m, d), total in expected.items():
    r = rng.random()
    if r < 0.08:
        continue
    if r < 0.16:
        pay(m, d, total + rng.choice([-50, -1, 1, 100]))
    elif r < 0.30:
        pay(m, d, total // 2)
        pay(m, d, total - total // 2)
    else:
        pay(m, d, total)
for k in range(15):
    pay(rng.randint(1, nm), nd + 20 + k, rng.choice([0, -200, 900]))
for table, data in (("transactions", txns), ("refunds", refunds), ("settlements", pays)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
