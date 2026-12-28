import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import base64
u, k, q, kind = A[1], A[2], A[3], A[4]
ROOMS = ["/gate", "/store", "/accounts", "/roof", "/lift", "/Store", "/store/keys"]
FAR = "é₹अमरশ茶🔑"
NAMES = ["asha", "ravi", "Ravi", "meena", "om", "constructor", "tara_2", "ASHA", "zoya", "guard"]


def code(s):
    return base64.b64encode(s.encode("utf-8")).decode()


def word():
    n = rng.randint(1, 8)
    abc = "abkmst27"
    if kind == "colon":
        abc = "ab:"
    if kind == "far":
        abc = "ab2" + FAR
    if kind == "mix":
        abc = "abkS2: !=#"
    s = "".join(rng.choice(abc) for _ in range(n)).strip().replace("  ", " ").replace("  ", " ").replace("  ", " ")
    return s or "k"


names = NAMES[:u] + ["w%d" % i for i in range(u - len(NAMES))]
rng.shuffle(names)
pw = {x: word() for x in names}
rows = ["%d %d %d" % (u, k, q)]
for x in names:
    rows.append("%s %s %s" % (x, ",".join(rng.sample(ROOMS, rng.randint(1, 4))), pw[x]))
top = 10**9 if q > 1000 else 60
tokens = []
for i in range(k):
    t = rng.choice(["tk", "Tk", "pass.", "k~", "a/b+"]) + str(i) + rng.choice(["", "", "=", "=="])
    tokens.append((t, rng.randint(1, top)))
    rows.append("%s %s %d" % (t, rng.choice(names), tokens[-1][1]))
for _ in range(q):
    now, r = rng.randint(0, top), rng.random()
    basic, bearer = "Basic", "Bearer"
    if kind in ("case", "mix"):
        basic = rng.choice(["Basic", "basic", "BASIC", "bAsIc"])
        bearer = rng.choice(["Bearer", "bearer", "BEARER"])
    gap = " "
    share = {"tokens": 0.15, "colon": 0.85, "far": 0.85}.get(kind, 0.5)
    if r < 0.06:
        head = rng.choice(["-", "Digest", "Basic", "bearer", "Token " + code("asha:a"), "BasicBearer " + code("om:b"), "Digest name=om"])
    elif r < share:
        x = rng.choice(names)
        p = pw[x]
        z = rng.random()
        if z < 0.1:
            p = p.split(":")[0]
        elif z < 0.2:
            p += rng.choice([":", ":a", "a"])
        elif z < 0.3:
            p = p.swapcase()
        elif z < 0.35:
            p = word()
        elif z < 0.4:
            x = rng.choice(["nobody", x.swapcase(), "", x + "x"])
        head = basic + gap + code(x + ":" + p if z < 0.95 else x)
    elif tokens:
        t, end = rng.choice(tokens)
        z = rng.random()
        now = rng.choice([end, end - 1, end + 1, 0]) if z < 0.6 else now
        if z > 0.9:
            t = rng.choice([t.swapcase(), "x" + t, t[:-1] or "x", "toString"])
        head = bearer + gap + t
    else:
        head = bearer + gap + "none"
    rows.append("%d %s %s" % (min(now, 10**9), rng.choice(ROOMS), head))
print("\n".join(rows))
