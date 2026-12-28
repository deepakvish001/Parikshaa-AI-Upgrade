import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, q, kind = A[1], A[2], A[3], A[4]
NAMES = ["Accept", "Via", "Date", "Host", "Set-Cookie", "Cache-Control", "X-Note", "Location", "Allow", "constructor", "X_Note", "X-Cookie", "Set-Cookie2"]
VALUES = ["text/html", "a, b", "", "Mon, 05 Jan 2026 09:30:00 GMT", "http://hut.test:81/a", "no-cache", "10:20:30", ":", "Rama  Bai", "x\ty", "GET", "0", "none", "[a]", "handle with care", ",", "q=0.5; b"]
COOKIES = ["id=7", "day=Mon, 05 Jan", "a=1; Path=/", "", "t=10:30", "id=7", "A=b"]


def mixed(name):
    r = rng.random()
    if kind == "case" or r < 0.4:
        return "".join(c.upper() if rng.random() < 0.5 else c.lower() for c in name)
    return name if r < 0.8 else name.lower() if r < 0.9 else name.upper()


def pad(lead):
    r = rng.random()
    if kind != "space" and r < 0.6:
        return " " if lead else ""
    return "".join(rng.choice(" \t ") for _ in range(rng.randint(0, 4)))


names = NAMES
if kind == "repeat":
    names = ["Via", "Allow", "Set-Cookie"]
if kind == "cookie":
    names = ["Set-Cookie", "Set-Cookie", "X-Cookie", "Set-Cookie2"]
if kind == "many":
    names = ["X-Label-%d" % i for i in range(n)] + ["Set-Cookie"]
values = VALUES
if kind == "colon":
    values = [v for v in VALUES if ":" in v] + ["::", "a:", ":a"]
if kind == "empty":
    values = ["", "", "", "a", ","]
print(t)
for _ in range(t):
    m = n if kind in ("many", "one") else rng.randint(1, n)
    k = q if kind in ("many", "one") else rng.randint(1, q)
    print(m)
    for i in range(m):
        name = "Via" if kind == "one" else rng.choice(names)
        cookie = name.lower() == "set-cookie"
        print(mixed(name) + ":" + pad(True) + rng.choice(COOKIES if cookie else values) + pad(False))
    print(k)
    asked = names + ["X-Lost", "toString", "Set-Cookies"]
    for i in range(k):
        name = rng.choice(asked)
        if kind == "one":
            name = "vIA" if i == 0 else "Via-%d" % i
        if kind == "many" and name == "Set-Cookie" and i:
            name = "X-Lost"
        print(mixed(name))
