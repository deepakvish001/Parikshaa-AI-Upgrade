import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    place = rng.choice(["own", "shared", "shared"])
    big = 100000000 if kind == "big" else rng.choice([3, 20, 100, 90000])
    names = {}
    if rng.random() < 0.8:
        names["max-age"] = rng.choice([0, rng.randint(0, big)]) if kind == "zero" else rng.randint(0, big)
    if rng.random() < 0.5:
        names["s-maxage"] = 0 if kind == "zero" and rng.random() < 0.6 else rng.randint(0, big)
    for word, p in (("no-store", 0.07), ("no-cache", 0.1), ("private", 0.2)):
        if rng.random() < (p * 4 if kind == "words" else p / 3 if kind in ("limit", "zero") else p):
            names[word] = None
    for word in ("public", "must-revalidate", "immutable"):
        if rng.random() < 0.12:
            names[word] = None
    if rng.random() < (0.8 if kind == "fake" else 0.05):
        for word in ("no-store", "no-cache", "private"):
            if kind == "fake" and rng.random() < 0.8:
                names.pop(word, None)
        word, value = rng.choice([("mode", "private"), ("note", "no-store"), ("team", "no-cache"), ("not-private", None), ("old-max-age", 7), ("max-age-hint", 99999), ("x-no-cache", None), ("no-store-after", 5), ("x-s-maxage", 50000)])
        names[word] = value
    life = names.get("max-age", 0)
    if place == "shared":
        life = names.get("s-maxage", life)
    total = max(0, life + rng.choice([-1, 0, 0, 1])) if kind == "limit" or rng.random() < 0.3 else rng.randint(0, big)
    age = rng.choice([0, rng.randint(0, total)])
    pieces = list(names.items())
    rng.shuffle(pieces)
    text = ""
    for word, value in pieces:
        if kind == "caps" or rng.random() < 0.1:
            word = rng.choice([word.upper(), word.title(), "".join(rng.choice([c, c.upper()]) for c in word)])
        if text:
            text += rng.choice([", ", ", ", ",", " ,", " , "])
        text += word if value is None else "%s=%s" % (word, value)
    print(place, age, total - age, text or "-")
