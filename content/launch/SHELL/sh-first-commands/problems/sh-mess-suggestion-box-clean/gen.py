import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["dal", "Rice", "more", "CHAI", "roti", "no", "salt", "please", "good", "*"]


def note():
    if rng.randint(1, 8) == 1:
        return ""
    parts = []
    for _ in range(rng.randint(1, 5)):
        r = rng.randint(1, 10)
        if r <= 2 and kind != "plain":
            parts.append(str(rng.randint(0, 99)))
        elif r == 3 or (kind == "loud" and r <= 6):
            parts.append(rng.choice(words) + "!" * rng.randint(1, 3))
        else:
            parts.append(rng.choice(words) + rng.choice(["", "", ".", ",", "?"]))
    gap = " " * (rng.randint(1, 3) if kind == "gaps" else 1)
    return gap.join(parts)[:60]


rows = [note() for _ in range(n)]
if rows and rows[-1] == "":
    rows[-1] = "ok"
m = rng.randint(0, min(n, 2000))
if kind == "nomorning":
    m = 0
if kind == "noevening":
    m = min(n, 2000)
print(m)
for row in rows:
    print(row)
