import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def one(k, kind):
    top = 10 ** k
    if kind == "low":
        return rng.randint(1, min(top, 3))
    if kind == "high":
        return top - rng.randint(1, min(top, 3))
    if kind == "ends":
        return rng.choice([0, 1, top - 1, top, top // 2])
    if kind == "halves":
        den = rng.choice([4, 8, 16, 40, 80])
        num = rng.randrange(1, den, 2)
        x = num * top
        return min(top, x // den + rng.randint(0, 1))
    if kind == "simple":
        den = rng.randint(1, 60)
        return (2 * rng.randint(0, den) * top + den) // (2 * den)
    return rng.randint(0, top)


if kind == "small":
    q = rng.randint(1, 30)
    rows = []
    for _ in range(q):
        k = rng.randint(1, 3)
        rows.append((k, one(k, rng.choice(["rand", "low", "high", "ends", "halves", "simple"]))))
else:
    q = 10000
    rows = []
    for _ in range(q):
        k = 9 if kind != "mix" else rng.randint(1, 9)
        rows.append((k, one(k, "rand" if kind == "mix" else kind)))
print(q)
for k, p in rows:
    print(k, p)
