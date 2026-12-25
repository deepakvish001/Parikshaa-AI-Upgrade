import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
chars = "abcdefghij ABC0123456789$`\\'\"*?!.,:;()[]{}#&<>~-"
if kind in ("plain", "free", "capped"):
    chars = "abcdefgh ABC"
def text(lo, hi):
    while True:
        s = "".join(rng.choice(chars) for _ in range(rng.randint(lo, hi)))
        s = " ".join(s.split())
        if len(s) >= lo:
            return s
grace = {"free": 1000, "nograce": 0}.get(kind, rng.randint(0, 10))
rate = rng.randint(1, 100 if kind != "plain" else 5)
cap = {"capped": rng.randint(0, 20), "nograce": 100000}.get(kind, rng.randint(0, 200))
print(n, grace, rate, cap)
for _ in range(n):
    d = rng.choice([grace, grace + 1, max(0, grace - 1), 0, rng.randint(0, 30), 1000])
    if kind == "free":
        d = rng.randint(0, 1000)
    note = "" if rng.randint(0, 2) == 0 else text(1, 20 if kind != "long" else 40)
    w = 12 if kind != "long" else 40
    print("%s|%s|%d|%s" % (text(1, w), text(1, w), d, note))
