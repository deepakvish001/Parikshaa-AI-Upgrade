import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, idle, total, kind = A[1], A[2], A[3], A[4]
USERS = ["asha", "ravi", "Ravi", "meena", "om", "zoya"]
many = kind == "wide"
now = rng.randint(0, 20)
ids, live, rows = [], {}, []


def new_id():
    s = rng.choice(["k", "K", "c", "z9"]) + str(len(ids))
    ids.append(s)
    return s


for i in range(n):
    r = rng.random()
    want = "visit"
    if not ids or r < (0.45 if many else 0.15):
        want = "login"
    elif r > 0.93:
        want = "logout"
    if i == n - 1 and n > 1:
        want = "visit"
    pick = None
    if ids:
        pick = rng.choice(ids if many or rng.random() < 0.15 else ids[-3:])
        if kind == "busy":
            pick = ids[-1] if rng.random() < 0.9 else pick
    step = rng.choice([0, 1, 2, max(1, idle // 2), rng.randint(0, idle)])
    if kind == "busy":
        step = rng.randint(0, max(1, idle - 1))
        if rng.random() < 0.05:
            step = idle
    if kind == "edge" and pick in live:
        start, last = live[pick]
        goal = rng.choice([last + idle, last + idle - 1, last + idle + 1, start + total, start + total - 1])
        step = goal - now if goal >= now else 0
    if many:
        step = rng.choice([0, 0, 1])
    now = min(10**9, now + step)
    if want == "login":
        old = "-"
        if ids and rng.random() < (0.7 if kind == "swap" else 0.4):
            old = rng.choice(ids[-4:])
        name = rng.choice(USERS[:2] if kind == "swap" else USERS)
        s = new_id()
        live.pop(old, None)
        live[s] = (now, now)
        rows.append("login %d %s %s %s" % (now, name, s, old))
    elif want == "visit":
        if rng.random() < 0.04:
            pick = rng.choice(["none", pick.swapcase() if pick else "none"])
        if pick in live:
            start, last = live[pick]
            if now - last < idle and now - start < total:
                live[pick] = (start, now)
        rows.append("visit %d %s" % (now, pick))
    else:
        live.pop(pick, None)
        rows.append("logout %d %s" % (now, pick))
print("%d %d %d" % (n, idle, total))
print("\n".join(rows))
