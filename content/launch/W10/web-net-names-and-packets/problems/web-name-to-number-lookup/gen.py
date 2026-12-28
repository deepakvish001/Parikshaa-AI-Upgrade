import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, q, kind = A[1], A[2], A[3]
pool = ["sari", "chai", "Kitab", "mithai", "phool", "juta", "Bartan", "ras", "namak", "kapda"]


def dress(name):
    if kind == "clean":
        return name
    x = rng.random()
    if x < 0.25:
        name = name.upper()
    elif x < 0.5:
        name = "".join(c.upper() if rng.random() < 0.4 else c for c in name)
    return name + "." if rng.random() < 0.3 else name


def address():
    return rng.choice(["192.0.2.", "198.51.100.", "203.0.113."]) + str(rng.randint(1, 254))


def give(name, many, rows):
    got = []
    for _ in range(many):
        a = address()
        if a not in got:
            got.append(a)
            rows.append("A %s %s" % (dress(name), a))


rows, ask = [], []
if kind in ("chain", "ring", "tail"):
    n = r - 2 if kind == "chain" else r
    names = ["%s-%d.example" % (rng.choice(pool).lower(), i) for i in range(n + 1)]
    for i in range(n):
        if i + 1 < n or kind == "chain":
            to = names[i + 1]
        else:
            to = names[0 if kind == "ring" or n < 2 else rng.randint(1, n - 1)]
        rows.append("CNAME %s %s" % (dress(names[i]), dress(to)))
    if kind == "chain":
        give(names[n], 2, rows)
    ask = [names[rng.randint(0, min(n, 20))] if rng.random() < 0.7 else names[rng.randint(0, n)] for _ in range(q)]
else:
    size = max(2, r * 2 // 3)
    names = ["%s-%d.example" % (rng.choice(pool).lower(), i) for i in range(size)]
    left = r
    for i, name in enumerate(names):
        if left == 0:
            break
        x = rng.random()
        if kind == "ends" and i == size - 1:
            x = 0.9
        if x < (0.85 if kind in ("rings", "ends") else 0.5):
            to = rng.choice(names[i + 1:] or names) if kind == "ends" else rng.choice(names)
            rows.append("CNAME %s %s" % (dress(name), dress(to)))
            left -= 1
        elif x < 0.95:
            before = len(rows)
            give(name, min(left, rng.randint(1, 8 if kind == "many" else 3)), rows)
            left -= len(rows) - before
    ask = [rng.choice(names) if rng.random() < 0.9 else "bazaar.example" for _ in range(q)]
rng.shuffle(rows)
print(len(rows), q)
print("\n".join(rows + [dress(x) for x in ask]))
