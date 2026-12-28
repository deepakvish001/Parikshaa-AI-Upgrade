import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, q, m, kind = A[1], A[2], A[3], A[4]


def text(v):
    return ".".join(str(v >> s & 255) for s in (24, 16, 8, 0))


def cut(v, p):
    return v >> (32 - p) << (32 - p)


heads = {"high": ["203.0.113", "192.168.7", "198.51.100"], "low": ["10.4.1", "10.4.2", "10.7.1"]}.get(kind, ["10.4.1", "10.4.9", "172.16.3", "192.168.7", "203.0.113"])
pool = []
for _ in range(6 if m < 10 else 40):
    v = 0
    for part in rng.choice(heads).split("."):
        v = v * 256 + int(part)
    pool.append(v * 256 + rng.choice([0, 1, 7, 128, 200, 255]))
lengths = {"zero": [0, 0, 8, 24], "exact": [31, 32, 32, 24], "odd": [1, 3, 9, 15, 17, 22, 23, 25, 30]}.get(kind, [0, 4, 8, 12, 16, 20, 24, 25, 28, 32])
out = ["%d %d" % (r, q)]
for i in range(1, r + 1):
    seen = {}
    if kind in ("ring", "chain", "nested"):
        ahead = i % r + 1
        if r > 1 and not (kind == "chain" and i == r):
            seen[(0, 0)] = ahead
        if kind == "chain" and i == r:
            seen[(0, 0)] = "here"
    tries = 0
    want = m if kind in ("full", "nested") else rng.randint(0, m)
    while len(seen) < want and tries < 20 * m:
        tries += 1
        p = rng.choice(lengths) if kind != "nested" else rng.randint(1, 32)
        if kind in ("ring", "chain") and p < 24:
            continue
        key = (cut(rng.choice(pool), p), p)
        if key in seen:
            continue
        others = [x for x in range(1, r + 1) if x != i]
        here = {"ring": 0.05, "chain": 0.05, "full": 0.02, "nested": 0.01, "exact": 0.4}.get(kind, 0.25)
        if kind in ("ring", "chain", "nested") and r > 1:
            seen[key] = "here" if rng.random() < here else i % r + 1
        else:
            seen[key] = "here" if not others or rng.random() < here else rng.choice(others)
    lines = list(seen.items())
    rng.shuffle(lines)
    if kind == "nested":
        lines.sort(key=lambda x: x[0][1])
    out.append(str(len(lines)))
    out += ["%s/%d %s" % (text(b), p, t) for (b, p), t in lines]
for _ in range(q):
    v = rng.choice(pool)
    if rng.random() < 0.2:
        v ^= 1 << rng.randint(0, 31)
    start = rng.randint(1, r)
    if kind in ("ring", "nested", "full"):
        limit = rng.choice([255, 255, 254, rng.randint(1, 255)])
    elif kind == "chain":
        limit = max(1, min(255, r - start + rng.choice([0, 0, 1, 1, 2])))
    else:
        limit = rng.choice([1, 1, 2, 3, 4, 9])
    out.append("%d %s %d" % (start, text(v), limit))
print("\n".join(out))
