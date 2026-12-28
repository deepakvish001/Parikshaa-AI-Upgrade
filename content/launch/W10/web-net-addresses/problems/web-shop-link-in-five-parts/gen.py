import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def word(lo=1, hi=6):
    return "".join(rng.choice("abcdeghikmnoprstuy0123456789") for _ in range(rng.randint(lo, hi)))


def tail(signs, pieces):
    return "".join(word() + rng.choice(signs) for _ in range(pieces)) + rng.choice(["", word()])


print(t)
for _ in range(t):
    host = ".".join([word() for _ in range(rng.randint(0, 2))] + [rng.choice(["example", "test", "my-shop.example"])])
    big = 14 if kind == "long" else 3
    p, q, f = rng.random() < 0.6, rng.random() < 0.6, rng.random() < 0.6
    if kind == "bare":
        p, q, f = False, rng.random() < 0.3, rng.random() < 0.3
    if kind in ("nopath", "slashes"):
        p, q, f = kind == "slashes" and rng.random() < 0.3, rng.random() < 0.8, rng.random() < 0.6
    if kind == "marks":
        q, f = rng.random() < 0.4, True
    if kind == "long":
        p = q = f = True
    path = "/" + tail(["/", "/", "-", "_", ".x", ":", "%20"], rng.randint(0, big)) if p else ""
    query = "?" + tail(["=", "&", "/", "?", ":", "=//", "?/"], rng.randint(0, big)) if q else ""
    frag = "#" + tail(["-", "/", "?", "=", ":", "?/", "://"], rng.randint(0, big)) if f else ""
    if kind == "empty":
        path, query, frag = rng.choice(["", "/"]), rng.choice(["", "?", "?" + word()]), rng.choice(["", "#", "#" + word()])
    print(rng.choice(["http", "https"]) + "://" + host + path + query + frag)
