import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]
HOSTS = ["school.example", "mag.test", "photos.mag.test", "board.example", "k.test"]
NAMES = ["a", "b", "poems", "issue3", "Cover", "x.html", "c..", "e.", "a.b", "v;p=1", "k,l", "d=e", "~r", "p+q", "1", "a&b"]
QUERIES = ["", "page=2", "q=a/../b", "to=http://k.test/x/../y", "a?b", "x=./y", "../z", "a=1&b=2", "//k.test/"]
FRAGMENTS = ["", "top", "a/../b", "?no", "x:y", "/..", "http://k.test/"]


def tail(p):
    out = ""
    if rng.random() < p:
        out += "?" + rng.choice(QUERIES)
    if rng.random() < p:
        out += "#" + rng.choice(FRAGMENTS)
    return out


def pieces(n, dots, holes):
    out = []
    for _ in range(n):
        r = rng.random()
        if r < dots:
            out.append(rng.choice(["..", "..", "."]))
        elif r < dots + holes:
            out.append("")
        else:
            out.append(rng.choice(NAMES))
    return out


def page():
    holes = 0.4 if kind == "holes" else 0.08
    path = "/" + "/".join(pieces(rng.randint(0, 5), 0, holes))
    if rng.random() < 0.3 and path != "/":
        path += "/"
    end = tail(0.5)
    if end == "?" or end.startswith("?#"):
        end = "?z" + end[1:]
    return rng.choice(["http://", "https://"]) + rng.choice(HOSTS) + path + end


def link():
    dots = {"dots": 0.7, "top": 0.95, "deep": 0.45, "holes": 0.3}.get(kind, 0.3)
    holes = {"holes": 0.4, "deep": 0.1}.get(kind, 0.06)
    count = rng.randint(900, 1200) if kind == "deep" else rng.randint(1, 12 if kind == "full" else 6)
    way = rng.choice(["short"] * 4 + ["root", "root", "host", "full", "bare", "bare"])
    if kind == "bare":
        way = "bare"
    if kind == "top":
        way = rng.choice(["short", "root", "root", "host", "full"])
    if kind == "host":
        way = rng.choice(["host", "full"])
    if way == "bare":
        return tail(0.65)
    row = pieces(count, dots, holes)
    if way == "short":
        row[0] = row[0] or "."
        text = "/".join(row)
        if len(row) > 1 and rng.random() < 0.2:
            text += "/"
    elif way == "root":
        if len(row) > 1:
            row[0] = row[0] or ".."
        text = "/" + "/".join(row)
    else:
        text = ("//" if way == "host" else rng.choice(["http://", "https://"])) + rng.choice(HOSTS) + "/" + "/".join(row)
    return text + tail(0.6 if kind == "inside" else 0.25)


out = [str(t)]
for _ in range(t):
    m = q if kind in ("full", "deep") else rng.randint(1, q)
    out += [page(), str(m)] + ["<" + link() + ">" for _ in range(m)]
print("\n".join(out))
