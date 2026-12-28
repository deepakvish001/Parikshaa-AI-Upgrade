import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
HOSTS = ["school.example", "board.example", "data.board.example", "school.test"]


def case(text, p=0.2):
    return "".join(c.upper() if rng.random() < 0.5 else c for c in text) if rng.random() < p else text


def address(scheme, host, port):
    own = "80" if scheme == "http" else "443"
    door = ":" + port if port != own else rng.choice(["", "", ":" + own])
    return case(scheme, 0.1) + "://" + case(host) + door + rng.choice(["", "/", "/marks", "/marks/10?roll=7", "/a:b//c"])


def origin(scheme, host, port):
    return scheme + "://" + host + ("" if port == ("80" if scheme == "http" else "443") else ":" + port)


def place():
    scheme = rng.choice(["https", "https", "http"])
    return scheme, rng.choice(HOSTS), rng.choice([("80" if scheme == "http" else "443")] * 4 + ["8080", "80", "443"])


def allow_origin(me, login):
    bad = 0.35 if kind == "port" else 0.12
    if rng.random() < bad:
        o = origin(*me)
        return rng.choice([o + "/", o.upper(), "null", me[1], o + ":" + ("443" if me[0] == "https" else "80"), "https://other.test", o + ", *", "http" + o[5:] if o[:5] == "https" else "https" + o[4:]])
    return "*" if rng.random() < (0.1 if login else 0.5) else origin(*me)


def reply(me, login, extra):
    heads = []
    if rng.random() < 0.95:
        heads.append((case("Access-Control-Allow-Origin"), allow_origin(me, login)))
    if rng.random() < (0.93 if login else 0.3):
        heads.append((case("Access-Control-Allow-Credentials"), "true" if rng.random() < 0.9 else rng.choice(["True", "false", "yes", "TRUE"])))
    heads += extra
    if rng.random() < 0.3:
        heads.append(rng.choice([("Vary", "Origin"), ("Server", "board"), ("Access-Control-Max-Age", "600")]))
    rng.shuffle(heads)
    return ["%s:%s%s" % (n, rng.choice([" ", " ", "", "  "]), v) for n, v in heads]


def joined(items):
    rng.shuffle(items)
    return "".join((rng.choice([",", ", ", " , "]) if i else "") + x for i, x in enumerate(items))


out = [str(t)]
for _ in range(t):
    me, there = place(), place()
    if rng.random() < (0.5 if kind == "port" else 0.08):
        there = (me[0], me[1], me[2]) if rng.random() < 0.4 else (there[0], me[1], there[2])
    login = rng.random() < (0.75 if kind == "login" else 0.4)
    plain = rng.random() < (0.6 if kind in ("star", "type", "login") else 0.35)
    method = rng.choice(["GET", "HEAD", "POST", "POST"]) if plain else rng.choice(["PUT", "DELETE", "PATCH", "OPTIONS", "patch"])
    pool = [("Accept", "application/json"), ("Accept-Language", "hi, en"), ("Content-Language", "hi")]
    asked = [x for x in pool if rng.random() < 0.2]
    if rng.random() < (0.85 if kind == "type" else 0.35):
        good = ["text/plain", "Text/Plain; charset=utf-8", "multipart/form-data; boundary=text", "application/x-www-form-urlencoded", "text/plain ;x=1"]
        asked.append(("Content-Type", rng.choice(good) if rng.random() < 0.55 else rng.choice(["application/json", "text/html", "text/plain-text", "application/json; a=text/plain", "text"])))
    for name, p in (("Authorization", 0.5 if kind == "star" else 0.2), ("X-Roll", 0.35), ("X-Class", 0.12), ("Range-Of-Marks", 0.08)):
        if rng.random() < p:
            asked.append((name, "Bearer a:b" if name == "Authorization" else str(rng.randint(1, 99))))
    rng.shuffle(asked)
    asked = [(case(n, 0.35), v) for n, v in asked]
    star = 0.6 if kind == "star" else 0.25
    verbs, names = [], []
    if rng.random() < star:
        verbs.append("*")
    if "*" not in verbs or login:
        if rng.random() < 0.88:
            verbs.append(method if rng.random() < 0.9 else method.swapcase())
    verbs += [x for x in ["GET", "PUT", "DELETE"] if rng.random() < 0.25]
    if rng.random() < star:
        names.append("*")
    for n, _ in asked:
        if rng.random() < (0.45 if "*" in names and not login else 0.9):
            names.append(case(n, 0.4))
    names += [x for x in ["X-Other", "Accept"] if rng.random() < 0.15]
    extra = []
    if verbs and rng.random() < 0.97:
        extra.append((case("Access-Control-Allow-Methods"), joined(verbs)))
    if names and rng.random() < 0.97:
        extra.append((case("Access-Control-Allow-Headers"), joined(names)))
    status = rng.choice([200, 204, 200, 204, 299]) if rng.random() < 0.92 else rng.choice([199, 300, 301, 403, 404, 500, 100])
    out.append(address(*me))
    out.append("%s %s %s" % (method, address(*there), "yes" if login else "no"))
    out.append(str(len(asked)))
    out += ["%s: %s" % x for x in asked]
    pre = reply(me, login, extra)
    out.append("%d %d" % (status, len(pre)))
    out += pre
    real = reply(me, login, [])
    out.append(str(len(real)))
    out += real
print("\n".join(out))
