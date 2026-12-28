import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
WORDS = ["water", "comes", "at", "6", "mela", "on", "Sunday", "bus", "late", "ration", "shop", "open", "200", "vote", "/notices/1", "rice:", "10kg"]
ODD = ["/", "/notices/", "/notices/0", "/notices/01", "/notices/007", "/notices/abc", "/notices/1/", "/notices/1/old", "/Notices", "/Notices/1", "/notice", "/noticesx", "/notices/-1", "/notices/+1", "/notices/1.0", "/notices/1e2", "/notices/2x", "/notices//1", "/notices?all", "/old/notices/1", "/notices/0x1"]


def note():
    if rng.random() < (0.5 if kind == "empty" else 0.06):
        return ""
    text = " ".join(rng.choice(WORDS) for _ in range(rng.randint(1, 8 if kind == "big" else 4)))
    return text[:60].strip()


weights = {"GET": 5, "HEAD": 3, "POST": 4, "PUT": 3, "PATCH": 1, "DELETE": 3}
if kind == "gone":
    weights.update(DELETE=7, POST=6)
if kind == "methods":
    weights = dict.fromkeys(weights, 2)
if kind == "put":
    weights.update(PUT=8)
if kind == "big":
    weights.update(POST=12, PUT=4, DELETE=4)
ways = [m for m, w in weights.items() for _ in range(w)]
top, hang = 0, []
print(q)
for i in range(q):
    method = rng.choice(ways)
    r = rng.random()
    if r < (0.5 if kind == "odd" else 0.05):
        path = rng.choice(ODD)
    elif (method == "POST") == (rng.random() < 0.9):
        path = "/notices"
    else:
        if hang and rng.random() < 0.65:
            n = hang[rng.randrange(len(hang))]
        else:
            n = top + rng.randint(1, 4) if rng.random() < 0.4 else rng.randint(1, max(3, top + 1))
        if kind == "jump" and method == "PUT" and rng.random() < 0.3:
            n = rng.randint(1, 900000000)
        path = "/notices/%d" % n
        if method == "PUT":
            if n not in hang[-50:]:
                hang.append(n)
            top = max(top, n)
        if method == "DELETE" and n in hang[:50] and rng.random() < 0.7:
            hang.remove(n)
    if method == "POST" and path == "/notices":
        top += 1
        hang.append(top)
    text = note() if method in ("POST", "PUT") else ""
    print(method + " " + path + (" " + text if text else ""))
