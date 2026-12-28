import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
origins = ["http://ration.test", "https://ration.test", "http://ration.test:81", "https://school.test", "http://card.ration.test", "https://zila.example:8443"]
if kind == "home":
    origins = origins[:1]
if kind == "scheme":
    origins = origins[:3]
places = ["/", "/form", "/form/", "/new", "/list?ward=3", "/a//b", "/Form", "/card", "/x/y", "/list"]
seen = []
known = set()
big = m > 60
while len(seen) < m + 3:
    if big:
        a = rng.choice(origins) + "/w%d/desk" % rng.randint(1, 30 * m)
    else:
        a = rng.choice(origins) + rng.choice(places) + rng.choice(["", "", str(rng.randint(1, 9))])
    if a not in known:
        known.add(a)
        seen.append(a)
listed, free = seen[:m], seen[m:]
moves = {"see": [303], "old": [301, 302], "keep": [307, 308]}.get(kind, [301, 302, 303, 307, 308])
rows = []
for i, a in enumerate(listed):
    status = rng.choice(moves)
    b = rng.choice(seen)
    if kind in ("chain", "full"):
        b = listed[i + 1] if i + 1 < m else free[0]
    elif kind == "ring":
        b = listed[(i + 1) % m]
    here = a[:a.index("/", 9)]
    if b.startswith(here + "/") and not b[len(here):].startswith("//") and rng.random() < 0.8:
        b = b[len(here):]
    elif kind not in ("chain", "full", "ring") and rng.random() < 0.3:
        b = rng.choice(places)
    calm = {"chain": 0, "full": 0.0002, "ring": 0, "other": 0.5}.get(kind, 0.15)
    if rng.random() < calm:
        status = rng.choice([200, 300, 304, 305, 306, 309, 404, 500, 201, 302])
        if rng.random() < 0.4 or status == 302:
            b = "-"
    rows.append("%s %d %s" % (a, status, b))
if kind == "full":
    rng.shuffle(rows[:m // 2])
elif not big:
    rng.shuffle(rows)
out = ["%d %d" % (m, q)] + rows
for i in range(q):
    method = rng.choice(["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"] + (["POST"] * 3 if kind in ("old", "keep") else ["HEAD", "HEAD", "PUT"] if kind == "see" else []))
    body = "no" if method in ("GET", "HEAD") or rng.random() < 0.2 else "yes"
    if kind == "chain" and m >= 22:
        a = listed[max(0, m - rng.choice([19, 20, 20, 21, 21, 22]))]
    elif kind == "full":
        a = listed[rng.randint(m * 3 // 4, m - 1)]
    else:
        a = rng.choice(seen)
    out.append("%s %s %s %s" % (method, a, body, "yes" if rng.random() < 0.8 else "no"))
print("\n".join(out))
