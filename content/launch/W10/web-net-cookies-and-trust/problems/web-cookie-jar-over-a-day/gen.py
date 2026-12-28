import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
NAMES = ["token", "menu", "Token", "seat", "k"] if kind != "few" else ["token", "k"]
PATHS = ["/", "/", "/lunch", "/Lunch", "/lunch/"] if kind != "few" else ["/", "/lunch"]
BAD = ["", "60s", "1.5", "+50", "\"60\"", "5 0", "x", "--5"]
STEP = 1 if q > 5000 else rng.choice([1, 2, 5])
now = rng.randint(0, 50)


def shake(word):
    return "".join(rng.choice([c.upper(), c.lower()]) for c in word) if rng.random() < 0.4 else word


def gap():
    return " " * rng.choice([0, 1, 1, 1, 2] if q < 5000 else [0, 1])


def age():
    r = rng.random()
    if kind == "bad" and r < 0.4:
        return rng.choice(BAD)
    if r < (0.5 if kind == "zero" else 0.2):
        return rng.choice(["0", "-1", "-30", "00", "-0"])
    return str(rng.randint(1, 12 * STEP)) if rng.random() < 0.9 else rng.choice(["999999999", "007"])


def date():
    if kind == "bad" and rng.random() < 0.4:
        return rng.choice(BAD + ["-5"])
    return str(max(0, now + rng.randint(-3, 12) * STEP))


out = []
for i in range(q):
    now = min(86400, now + (0 if rng.random() < 0.4 else rng.randint(1, 2 * STEP)))
    r = rng.random()
    shows = 0.3 if q < 5000 else 0.22
    if r < shows or i == q - 1:
        out.append("%d show" % now)
        continue
    if r < shows + (0.2 if kind == "close" else 0.05 if q < 5000 else 0.02):
        out.append("%d close" % now)
        continue
    s = gap() if rng.random() < 0.2 else ""
    s += rng.choice(NAMES) + rng.choice(["", "", " "]) + "=" + rng.choice(["", "", " "])
    s += rng.choice([str(rng.randint(1, 99)), "A%d" % rng.randint(1, 9), "a=b", "x==", "", "p q"])
    p_age, p_date = {"both": (0.9, 0.9), "close": (0.3, 0.2), "bad": (0.8, 0.5), "zero": (0.7, 0.4)}.get(kind, (0.5, 0.35))
    more = []
    for word, p, make in (("Max-Age", p_age, age), ("Expires", p_date, date), ("Path", 0.6, lambda: rng.choice(PATHS + ["", "lunch"]))):
        times = 0 if rng.random() > p else 1 if rng.random() < 0.75 else 2
        more += [shake(word) + rng.choice(["=", "=", " = "]) + make() for _ in range(times)]
    if rng.random() < 0.3:
        more.append(rng.choice(["Secure", "HttpOnly", "SameSite=Lax", "Max-Ages=0", "MaxAge=0", "Path", "", "Priority=High"]))
    rng.shuffle(more)
    for m in more:
        s += ";" + gap() + m
    out.append("%d set %s" % (now, s))
print(q)
print("\n".join(out))
