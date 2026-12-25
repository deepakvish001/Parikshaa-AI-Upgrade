# Args: seed accounts max_entries. Prints INSERTs, seeded.
import datetime
import random
import sys


def emit(table, rows):
    def v(x):
        return "NULL" if x is None else "'%s'" % x if isinstance(x, str) else str(x)

    for i in range(0, len(rows), 300):
        print("INSERT INTO %s VALUES\n" % table + ",\n".join("(" + ", ".join(v(c) for c in r) + ")" for r in rows[i:i + 300]) + ";")


seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.datetime(2026, 9, 1)
accounts, ledger, eid = [], [], 0
for a in range(1, n + 1):
    opening = rng.randrange(-2000, 50000, 100)
    accounts.append((a, "Holder %d" % a, opening))
    real, t, drift = opening, start, 0
    for _ in range(rng.randint(0, m)):
        eid += 1
        if rng.random() > 0.1:
            t += datetime.timedelta(minutes=rng.randint(1, 600))
        amount = rng.choice([0, 100, -100, 2500, -900, 5000, -4000])
        real += amount
        r = rng.random()
        if a % 4 and r < 0.02:
            drift = rng.choice([-500, 100, 0])
        stored = None if a % 4 and r > 0.985 else real + drift
        ledger.append((eid, a, t.strftime("%Y-%m-%d %H:%M:%S"), amount, stored))
# Some rows sync late: swap ids within an account.
for _ in range(len(ledger) // 25):
    i = rng.randrange(len(ledger) - 1)
    x, y = ledger[i], ledger[i + 1]
    if x[1] == y[1]:
        ledger[i], ledger[i + 1] = (y[0],) + x[1:], (x[0],) + y[1:]
emit("accounts", accounts)
emit("ledger", ledger)
