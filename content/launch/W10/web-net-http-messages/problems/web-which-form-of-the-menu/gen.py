import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, f, r, kind = A[1], A[2], A[3], A[4]
kinds = ["text", "image", "application", "audio", "font", "tex", "text-x"]
subs = ["html", "plain", "csv", "png", "svg", "svg+xml", "json", "ld+json", "webp", "htm", "x.menu", "v2"]
if f > 30:
    kinds = ["k%d" % i for i in range(12)] + kinds
    subs = ["s%d" % i for i in range(60)] + subs
elif kind == "tight":
    kinds, subs = kinds[:2], subs[:4]


def dress(x):
    if kind not in ("case", "mix", "large"):
        return x
    return rng.choice([x, x, x.upper(), x.title(), "".join(rng.choice([c, c.upper()]) for c in x)])


def weight():
    if kind == "zero":
        return rng.choice(["0", "0.0", "0.000", "1", "0.4", "0.001"])
    if kind == "ties":
        return rng.choice(["0.5", "0.50", "0.500", "1", "1.0", "1.000"])
    if kind == "close":
        return rng.choice(["0.8", "0.79", "0.801", "0.08", "0.799", "0.81", "0.080"])
    return rng.choice(["0", "1", "0.%d" % rng.randint(0, 9), "0.%02d" % rng.randint(0, 99), "0.%03d" % rng.randint(0, 999)])


out = [str(t)]
for _ in range(t):
    every = [a + "/" + b for a in kinds for b in subs]
    nf = f if kind == "large" else rng.randint(1, min(f, len(every)))
    forms = rng.sample(every, nf)
    pool = set(rng.sample(forms, rng.randint(0, nf)))
    if kind in ("none",):
        pool = set()
    wide = [a + "/*" for a in kinds]
    pool |= set(rng.sample(wide, rng.randint(0, len(wide) if kind != "none" else 2)))
    if rng.random() < {"none": 0, "zero": 0.8, "large": 1}.get(kind, 0.5):
        pool.add("*/*")
    pool |= set(rng.sample(every, min(len(every), rng.randint(0, 3 if f < 30 else 40))))
    pool = sorted(pool)
    rng.shuffle(pool)
    pool = pool[:r]
    if rng.random() < 0.03 and kind != "large":
        pool = []
    items = []
    for x in pool:
        text = dress(x)
        if rng.random() < (0.95 if kind in ("zero", "ties", "close", "large") else 0.6):
            if kind == "none":
                text += ";q=" + rng.choice(["0", "0.0", "0.00"] if rng.random() < 0.7 else ["0.2"])
            else:
                text += rng.choice([";", "; ", " ;", " ; "]) + rng.choice(["q", "q", "q", "Q"] if kind in ("case", "mix") else ["q"]) + "=" + weight()
        items.append(text)
    text = ""
    for i, x in enumerate(items):
        text += (rng.choice([",", ", ", ", ", " , ", " ,"]) if i else "") + x
    out.append(text)
    out.append(" ".join(dress(x) for x in forms))
print("\n".join(out))
