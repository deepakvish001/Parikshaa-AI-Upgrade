# Args: seed users. Prints INSERTs: referral chains with scattered ids, deleted referrers and self referrals.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
names = ["Asha", "Bala", "Chetan", "Divya", "Esha", "Farid", "Gita", "Hari", "Isha", "Jai"]
rows = []
for k, uid in enumerate(ids):
    p = rng.random()
    if k < 5 or p < 0.02:
        ref = "NULL"
    elif p < 0.04:
        ref = str(uid)
    elif p < 0.06:
        ref = str(10 * n + k)
    else:
        ref = str(ids[rng.randrange(max(0, k - 8), k)])
    rows.append(f"({uid}, '{rng.choice(names)}', {ref})")
rng.shuffle(rows)
for i in range(0, len(rows), 300):
    print("INSERT INTO users VALUES\n" + ",\n".join(rows[i:i + 300]) + ";")
