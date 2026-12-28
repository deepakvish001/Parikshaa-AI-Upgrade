import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
HOSTS = ["chai.bazaar.example", "bazaar.example", "a.chai.bazaar.example", "Chai.Bazaar.example", "sari.test", "my.sari.test"]


def days(now, p):
    if rng.random() < p:
        a, b = now - rng.choice([0, 1, 40]), now + rng.choice([0, 1, 40])
    elif rng.random() < 0.5:
        a, b = now + rng.choice([1, 9]), now + 50
    else:
        a, b = now - 50, now - rng.choice([1, 9])
    return max(0, a), max(0, a, b)


def names(host, good):
    front, _, rest = host.partition(".")
    fine = [host, host.lower(), host.upper(), "*." + rest]
    bad = ["*." + host, "*", front[0] + "*." + rest, "*.*." + rest.partition(".")[2] if "." in rest else "x.y", "*" + rest, rest if "." in rest else "z." + rest, "other.test", "*.other.test", front + "x." + rest, "*." + rest.partition(".")[2] if "." in rest else "q.r", front + ".*"]
    row = [rng.choice(bad) for _ in range(rng.randint(0, 3) if good else rng.randint(1, 4))]
    if good:
        row.append(rng.choice(fine))
    rng.shuffle(row)
    return row


def case(size):
    now = rng.randint(100, 900)
    host = rng.choice(HOSTS)
    good = rng.random() < (0.5 if kind == "names" else 0.95)
    a, b = days(now, 0.6 if kind == "names" else 0.95)
    papers = []
    if kind == "ladder":
        h = size // 4
        for i in range(h):
            for x in "ab":
                for y in "ab":
                    papers.append(("L%d%s" % (i, x), "L%d%s" % (i + 1, y), "yes", "-"))
        signer, roots = "L0a", ["Root"] if rng.random() < 0.5 else ["Root", "L%da" % h]
        limits = False
    elif kind == "trap":
        # a long way and a short way to the same office, whose paper has a tight limit
        k = max(2, min(size - 3, rng.randint(2, 12)))
        way = ["S"] + ["W%d" % i for i in range(k)] + ["M"]
        papers = [(way[i], way[i + 1], "yes", "-") for i in range(len(way) - 1)]
        papers += [("S", "M", "yes", "0"), ("M", "Root", "yes", str(rng.choice([0, 1, 1, 1, 2, k])))]
        if rng.random() < 0.4:
            papers.append(("W0", "S", "yes", "-"))
        signer, roots = "S", ["Root"]
        limits = False
    elif kind == "line":
        papers = [("O%d" % i, "O%d" % (i + 1), "yes", "-" if rng.random() < 0.5 else str(min(15000, i + rng.randint(0, 3)))) for i in range(size)]
        cut = rng.random()
        if cut < 0.3 and size:
            i = rng.randrange(size)
            papers[i] = (papers[i][0], papers[i][1], "yes", str(max(0, i - 1)))
        signer, roots = "O0", ["O%d" % size]
        limits = False
    else:
        m = max(2, size * 2 // 3)
        office = ["Zila", "zila", "Rajya", "Nagar", "Gram", "Mandal", "Kendra", "K-2"][:m]
        office += ["N%d" % i for i in range(m - len(office))]
        reach = m if rng.random() < 0.5 else 3
        for _ in range(size):
            i = rng.randrange(m)
            j = rng.randrange(m) if rng.random() < 0.25 else min(m - 1, i + rng.randint(1, reach))
            papers.append((office[i], office[j], "yes" if rng.random() < 0.9 else "no", None))
        signer = office[rng.randrange(max(1, min(m, 3)))]
        roots = [office[m - 1]] if rng.random() < 0.8 else ["Unknown"]
        if rng.random() < 0.3:
            roots.append(rng.choice(office))
        limits = True
    p = 0.97 if kind in ("ladder", "trap", "line") else 0.7 if kind == "dates" else 0.88
    tight = 0.75 if kind == "limits" else 0.35
    lines = []
    for name, by, may, limit in papers:
        x, y = days(now, 1 if kind in ("ladder", "line") else p)
        if limits:
            limit = str(rng.choice([0, 0, 1, 1, 2, 3])) if rng.random() < tight else "-"
        lines.append("%s %s %d %d %s %s" % (name, by, x, y, may, limit))
    rng.shuffle(lines)
    rng.shuffle(roots)
    return ["%s %d" % (host, now), "%d %d %s %s" % (a, b, signer, " ".join(names(host, good))), str(len(lines))] + lines + [" ".join(roots)]


out = [str(t)]
for _ in range(t):
    out += case(n if kind == "ladder" or t == 1 else rng.randint(0, n))
print("\n".join(out))
