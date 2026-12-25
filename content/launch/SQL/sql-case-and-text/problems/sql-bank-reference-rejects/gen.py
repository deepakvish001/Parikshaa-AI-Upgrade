# Args: seed rows. Prints INSERTs for transfers; some reference codes are deliberately malformed.
import random
import string
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
digits = lambda k: "".join(rng.choice(string.digits) for _ in range(k))
rows = []
for i in range(1, n + 1):
    good = "TXN-" + digits(6) + rng.choice(string.ascii_uppercase)
    r = rng.random()
    if r < 0.55:
        ref = good
    elif r < 0.62:
        ref = good.lower()
    elif r < 0.68:
        ref = good[:-1] + good[-1].lower()
    elif r < 0.74:
        p = rng.randint(5, 8)
        ref = good[:p] + rng.choice("OIl -") + good[p + 1:]
    elif r < 0.80:
        ref = good[:-1] + digits(1)
    elif r < 0.86:
        ref = good + rng.choice(["X", " ", "1"])
    elif r < 0.92:
        ref = good.replace("TXN-", "TXN" + rng.choice("_/ 0"))
    elif r < 0.95:
        ref = ""
    else:
        ref = None
    value = "NULL" if ref is None else "'" + ref + "'"
    rows.append(f"({i}, {value}, {rng.randint(1, 50) * 100})")
for i in range(0, len(rows), 250):
    print("INSERT INTO transfers VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
