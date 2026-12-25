import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
digits = "0123456789"


def number():
    good = str(rng.randint(10000, 99999))
    bad = [good[:4], good + "7", "0" + good[1:], "0" + good, good[:4] + "A", "A" + good[1:], "00" + good, "X" + good, good[:2] + "B" + good[3:]]
    if kind == "good":
        return good
    if kind == "bad":
        return rng.choice(bad)
    return rng.choice(bad + [good] * 6)


print(n)
for _ in range(n):
    if kind == "short":
        km = rng.randint(45, 55)
    else:
        km = rng.randint(1, 3000)
    print(number(), km)
