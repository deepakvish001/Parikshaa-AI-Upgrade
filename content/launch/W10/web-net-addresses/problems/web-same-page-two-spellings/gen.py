import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
FREE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~"
SEGS = ["a", "B", "b", "patra", "Patra", "2026", "x.html", "~r", "a%2Fb", "a%2Bb", "a+b", "%2541", "%E0%A4%AA", "k=1", "%25", "", "...", "a:b", "u@v"]
QUERIES = [None, None, "", "a=1", "a=1&b=2", "b=2&a=1", "A=1", "q=x%2Fy", "q=x/y", "q=x/../y", "q=a+b", "q=a%20b", "q=%26", "?"]
HOSTS = ["gram.example", "zila.test", "a.zila.test"]
CALM = kind == "large"


def parts(text):
    i = 0
    while i < len(text):
        step = 3 if text[i] == "%" else 1
        yield text[i:i + step]
        i += step


def respell(text, p):
    out = []
    for x in parts(text):
        if len(x) == 3:
            out.append(x.lower() if rng.random() < 0.5 else x)
        elif x in FREE and rng.random() < p:
            out.append(("%%%02x" if rng.random() < 0.5 else "%%%02X") % ord(x))
        else:
            out.append(x)
    return "".join(out)


def spell(a):
    scheme, host, port, segs, query = a
    s = "".join(c.upper() if rng.random() < (0.5 if kind == "case" else 0.1) else c for c in scheme)
    h = "".join(c.upper() if rng.random() < (0.5 if kind == "case" else 0.1) else c for c in host)
    own = "80" if scheme == "http" else "443"
    if port == "" and rng.random() < (0.8 if kind == "port" else 0.3):
        door = rng.choice([":", ":" + own])
    else:
        door = ":" + port if port else ""
    p = 0.35 if kind in ("percent", "order") else 0.05
    d = 0.4 if kind in ("dots", "order") else 0.08
    row = []
    for i, x in enumerate(segs):
        if rng.random() < d:
            row += rng.choice([["."], ["zz", ".."], ["a", ".", ".."], ["", ".."]] + ([[".."], ["..", "."]] if i == 0 else []))
        row.append(x)
    if row[-1] == "" and rng.random() < d:
        row = row[:-1] + rng.choice([["."], ["k", ".."]])
    path = "" if segs == [""] and row == [""] and rng.random() < 0.5 else "/" + "/".join(respell(x, p) for x in row)
    tail = "" if query is None else "?" + respell(query, p)
    if rng.random() < 0.25:
        tail += "#" + rng.choice(["", "top", "a?b", "/x"])
    return s + "://" + h + door + path + tail


def near(a):
    scheme, host, port, segs, query = a
    k = rng.randint(0, 7)
    if k == 0:
        port = rng.choice(["80", "443", "8080", ""])
        port = "" if port == ("80" if scheme == "http" else "443") else port
    elif k == 1:
        scheme = "http" if scheme == "https" else "https"
        port = "" if port == ("80" if scheme == "http" else "443") else port
    elif k == 2:
        segs = segs + [""]
    elif k == 3:
        query = rng.choice(QUERIES)
    elif k == 4:
        segs = ["".join(x if len(x) == 3 else x.swapcase() for x in parts(s)) for s in segs]
    elif k == 5:
        i = rng.randrange(len(segs))
        segs = segs[:i] + [rng.choice(SEGS)] + segs[i + 1:]
    elif k == 6:
        segs = [""] + segs
    else:
        host = rng.choice(HOSTS)
    return scheme, host, port, segs, query


out = [str(t)]
for _ in range(t):
    m = n if kind in ("distinct", "large") else rng.randint(1, n)
    out.append(str(m))
    if kind == "distinct":
        ids = rng.sample(range(10000, 99999), m)
        out += ["http://a.test/%d" % x for x in ids]
        continue
    pool = []
    for _ in range(rng.randint(1, 3) if not CALM else 60):
        port = rng.choice(["", "", "8080", "443", "80"])
        scheme = rng.choice(["http", "https"])
        port = "" if port == ("80" if scheme == "http" else "443") else port
        segs = [rng.choice(SEGS) for _ in range(rng.randint(1, 3))] if rng.random() < 0.7 else [""]
        pool.append((scheme, rng.choice(HOSTS), port, segs, rng.choice(QUERIES)))
    for _ in range(m):
        a = rng.choice(pool)
        if rng.random() < 0.35:
            a = near(a)
            if len(pool) < 400 and len(a[3]) < 6:
                pool.append(a)
        out.append(spell(a))
print("\n".join(out))
