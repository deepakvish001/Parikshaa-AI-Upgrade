import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, q, kind = A[1], A[2], A[3]
BASE = ["zila.example", "myzila.example", "gaon.test"]
SUB = ["tax", "water", "a.tax", "my", "tax-old", "my.zila"]
PARTS = ["form", "forms", "Form", "new", "f", "list", "form.html"]
NAMES = ["lang", "id", "Id", "seat", "k", "theme", "u_1"]


def host(low=False):
    b = BASE[0] if rng.random() < 0.7 else rng.choice(BASE)
    r = rng.random()
    if r < (0.15 if low else 0.5):
        return b
    return rng.choice(SUB) + "." + b


def path(deep=3):
    n = rng.randint(0, deep)
    if n == 0:
        return "/"
    p = "/" + "/".join(rng.choice(PARTS[:3] if kind == "path" else PARTS) for _ in range(n))
    r = rng.random()
    return p + ("/" if r < 0.3 else "//" if r < 0.34 else "")


rows, seen = [], set()
tries = 0
while len(rows) < c:
    tries += 1
    name = rng.choice(NAMES) if c < 60 else rng.choice(NAMES) + str(rng.randint(0, 99))
    d = host()
    p = path(2)
    if kind == "order":
        d, p = rng.choice(["zila.example", "tax.zila.example"]), rng.choice(["/", "/f", "/form", "/form/", "/f/list", "/form/f"])
    if kind == "all":
        d, p = "zila.example", "/" + "f/" * rng.randint(0, 20)
    if tries > 40 * c:
        name = "z%d" % tries
    if (name, d, p) in seen:
        continue
    seen.add((name, d, p))
    value = rng.choice(["hi", "42", "", "a=b", "x9-z", "7"]) if kind != "all" else "v" * rng.randint(1, 4)
    wide = "wide" if rng.random() < (0.5 if kind == "host" else 0.7) or kind == "all" else "exact"
    rows.append("%s=%s %s %s %s %s" % (name, value, d, wide, p, "secure" if rng.random() < (0.6 if kind == "secure" else 0.25) else "any"))
stored = [r.split() for r in rows]
for _ in range(q):
    s = "http" if rng.random() < 0.4 else "https"
    h, p = host(True), path()
    r = rng.random()
    if kind == "all":
        h, p = rng.choice(["zila.example", "tax.zila.example"]), "/" + "f/" * rng.randint(3, 25)
    elif kind == "order":
        h, p = "tax.zila.example", "/form/f/list"
        if r < 0.3:
            p = "/f/list"
    elif r < 0.6:
        one = rng.choice(stored)
        h = one[1] if rng.random() < 0.4 else rng.choice(["x.", "my", "a.b.", ""]) + one[1]
        p = one[3] + rng.choice(["", "/", "s", "/new", "new", "/new/"])
        if rng.random() < 0.15 and len(p) > 1:
            p = p[:-1]
    rows.append("%s %s %s" % (s, h, p))
print(c, q)
print("\n".join(rows))
