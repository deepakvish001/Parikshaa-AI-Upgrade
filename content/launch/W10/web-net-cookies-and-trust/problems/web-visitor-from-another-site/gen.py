import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, e, c, q, kind = A[0], A[1], A[2], A[3], A[4]
base = ["example", "co.example", "shop.co.example", "test", "gov.test", "b.test", "web.hosting.example"]
if kind == "unknown":
    base = ["co.example", "gov.test"]
endings = base[:max(1, e)] if e < 7 else list(base)
i = 0
while len(endings) < e:
    i += 1
    endings.append("%s%d.%s" % (rng.choice(["zila", "gaon", "mandi"]), i, rng.choice(["example", "test", "co.example", "x.y.test"])))
rng.shuffle(endings)
WORDS = ["Strict", "Lax", "None", "-", "strict", "LAX", "none", "Maybe", "NONE", "Nonee"]
FRONT = ["bank", "coupon", "a", "b", "co", "my-bank"]


def host():
    r = rng.random()
    tail = rng.choice(endings if rng.random() < 0.8 else ["example", "test", "co.example", "xyz", "taco.example"])
    if r < 0.12:
        return tail
    n = 1 if r < 0.5 else 2 if r < 0.85 else 3
    return ".".join([rng.choice(FRONT) for _ in range(n)] + [tail])


def cousin(h):
    parts = h.split(".")
    r = rng.random()
    if r < 0.3:
        return h
    if r < 0.55:
        return rng.choice(FRONT) + "." + h
    if r < 0.75 and len(parts) > 1:
        return ".".join(parts[1:])
    return ".".join([rng.choice(FRONT)] + parts[1:]) if len(parts) > 1 else h


def address(scheme, h):
    return scheme + "://" + h + (rng.choice([":8080", ":443", ":80"]) if rng.random() < 0.2 else "")


out = ["%d %d %d" % (e, c, q), " ".join(endings)]
for k in range(c):
    word = WORDS[k % len(WORDS)] if c >= 6 else rng.choice(WORDS)
    out.append("%s%d %s %s" % (rng.choice(["sid", "lang", "Token"]), k, word, rng.choice(["yes", "no"])))
for _ in range(q):
    to = host()
    s = "https" if rng.random() < 0.75 else "http"
    s2 = s if rng.random() < (0.4 if kind == "scheme" else 0.85) else ("http" if s == "https" else "https")
    came = "-" if rng.random() < 0.08 else address(s2, cousin(to) if rng.random() < 0.75 else host())
    method = rng.choice(["GET", "GET", "HEAD", "OPTIONS", "TRACE", "POST", "POST", "PUT", "PATCH", "DELETE"])
    move = rng.random() < (0.9 if kind == "move" else 0.6)
    out.append("%s %s %s %s" % (method, "move" if move else "part", came, address(s, to)))
print("\n".join(out))
