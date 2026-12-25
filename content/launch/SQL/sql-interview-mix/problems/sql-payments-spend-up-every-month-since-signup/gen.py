# Args: seed. Prints users with several payments a month; most totals climb, some stall, skip a month or fail.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
users, rows, pid = [], [], 0
for u in range(1, 301):
    start = 2025 * 12 + rng.randint(0, 14)
    users.append("(%d,'User %03d','%04d-%02d-%02d')" % (u, u, start // 12, start % 12 + 1, rng.randint(1, 28)))
    total = 100
    months = rng.randint(1, 7)
    for k in range(months):
        mi = start + k
        luck = rng.random()
        if k:
            total += 0 if luck < 0.04 else (-30 if luck < 0.07 else 50)
        if luck > 0.97:
            continue
        status = "failed" if 0.93 < luck <= 0.97 else "success"
        first = rng.randint(1, total - 1)
        for amt in (first, total - first):
            pid += 1
            rows.append("(%d,%d,'%04d-%02d-28',%d,'%s')" % (pid, u, mi // 12, mi % 12 + 1, amt, status))
        if rng.random() < 0.1:
            pid += 1
            rows.append("(%d,%d,'%04d-%02d-28',999,'failed')" % (pid, u, mi // 12, mi % 12 + 1))
print("INSERT INTO users VALUES " + ",".join(users) + ";")
for i in range(0, len(rows), 250):
    print("INSERT INTO payments VALUES " + ",".join(rows[i:i + 250]) + ";")
