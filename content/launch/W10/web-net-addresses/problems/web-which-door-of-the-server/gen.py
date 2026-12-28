import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
OWN = {"http": 80, "https": 443, "ws": 80, "wss": 443, "ftp": 21}


def word(lo=1, hi=7):
    return "".join(rng.choice("abcdefghiklmnoprstuvy") for _ in range(rng.randint(lo, hi)))


many = n if kind == "far" else max(1, min(40, n // 3))
hosts = [rng.choice([word(1, 3), word(4, 9), word(2, 4) + "-" + str(rng.randint(1, 99))]) + rng.choice([".example", ".test"]) for _ in range(many)]
print(n)
for i in range(n):
    s = rng.choice(list(OWN))
    h = hosts[i] if kind == "far" else rng.choice(hosts)
    if kind in ("case", "mix") and rng.random() < 0.5:
        h = "".join(c.upper() if rng.random() < 0.4 else c for c in h)
    port = ""
    if kind == "own":
        port = rng.choice(["", ":%d" % OWN[s], ":%d" % rng.choice(list(OWN.values()))])
    elif kind != "plain" and rng.random() < 0.5:
        port = ":%d" % rng.choice([80, 443, 21, 8080, 3000, 1, 65535, rng.randint(1, 65535)])
    rest = rng.choice(["", "/", "/" + word(), "/" + word() + "/" + word(), "?" + word() + "=" + word(), "#" + word()])
    if kind in ("colon", "far") or kind == "mix" and rng.random() < 0.3:
        rest = rng.choice(["/", "?", "#", "/" + word() + "/", "?t="]) + word(0, 3) + ":" + str(rng.choice([80, 443, rng.randint(0, 99999)])) + rng.choice(["", "/" + word(), ":" + str(rng.randint(0, 9))])
    print(s + "://" + h + port + rest)
