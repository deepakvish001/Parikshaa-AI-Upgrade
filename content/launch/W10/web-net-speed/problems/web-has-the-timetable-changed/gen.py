import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]


def tag(signs, most):
    return '"' + "".join(rng.choice(signs) for _ in range(rng.randint(0, most))) + '"'


print(t)
for _ in range(t):
    signs = {"commas": ",,a", "slash": "W/,*", "big": "abcXYZ0189,;:-_/*"}.get(kind) or rng.choice(["abAB", "v12", "a,", "W/a", "*a1"])
    most = 12 if kind == "big" else 3
    pool = [tag(signs, most) for _ in range(5 if kind != "big" else 20)]
    mine = pool[0]
    other = mine.swapcase()
    if "W" not in mine:
        pool.append(other)
    changed = rng.randint(0, 1000000000) if kind == "big" else rng.randint(0, 9)
    weak = "W/" if rng.random() < (0.5 if kind in ("weak", "slash") else 0.2) else ""
    q = n if kind == "big" or n > 100 else rng.randint(1, n)
    print(weak + mine, changed, rng.randint(1, 1000000 if rng.random() < 0.5 else 9), q)

    def group(hit):
        if rng.random() < (0.5 if kind == "star" else 0.05):
            return "*"
        k = rng.randint(1, 10 if kind == "big" else 4)
        items = [rng.choice(pool[1:]) for _ in range(k)]
        if rng.random() < hit:
            items[rng.randrange(k)] = mine
        p = 0.6 if kind in ("weak", "slash") else 0.2
        text = ""
        for x in items:
            if text:
                text += rng.choice([", ", ", ", ",", " , "])
            text += ("W/" if rng.random() < p else "") + x
        return text

    for _ in range(q):
        method = rng.choice(["GET", "GET", "HEAD", "PUT", "DELETE"])
        heads = []
        if rng.random() < (0.8 if kind in ("guard", "weak") else 0.25):
            heads.append("If-Match: " + group(0.6))
        if rng.random() < (0.25 if kind in ("guard", "time") else 0.75):
            heads.append("If-None-Match: " + group(0.2 if kind == "both" else 0.5))
        if rng.random() < (0.9 if kind in ("time", "both") else 0.3):
            heads.append("If-Modified-Since: %d" % min(1000000000, max(0, changed + rng.choice([-1, 0, 0, 1, 5]))))
        rng.shuffle(heads)
        print(method, len(heads))
        for h in heads:
            print(h)
