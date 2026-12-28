import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ODD = ["", "256", "01", "00", "000", "007", "1e2", "+1", "-1", "-0", "0x10", " 1", "1 ", "1 2", "999", "1000", "a", "l0", "O", "1a", "300", "260", "99999999999999999999", "1_0", "1,5", "0255", "255 ", "2 55", "0b1", "Infinity", "1n", " "]


def good():
    return str(rng.choice([0, 1, 9, 10, 99, 100, 199, 200, 249, 250, 255, rng.randint(0, 255), rng.randint(0, 255)]))


print(n)
for _ in range(n):
    p = [good() for _ in range(4)]
    dot = "."
    r = rng.random()
    if kind == "good":
        r = 1
    if r < 0.6:
        way = {"odd": 0, "zeros": 1, "limit": 2, "count": 3}.get(kind, rng.randint(0, 4))
        at = rng.randint(0, 3)
        if way == 0:
            p[at] = rng.choice(ODD)
        elif way == 1:
            p[at] = "0" * rng.randint(1, 2) + p[at]
        elif way == 2:
            p[at] = str(rng.choice([256, 257, 259, 260, 299, 300, 512, 999, 1000, rng.randint(256, 1200)]))
        elif way == 3:
            p = [good() for _ in range(rng.choice([1, 2, 3, 5, 6]))]
            if rng.random() < 0.3:
                p = rng.choice([p[:4] + [""], [""] + p[:4], p[:2] + [""] + p[2:4]])
        else:
            dot = rng.choice([",", "-", " ", "..", ":", ". "])
    print('"' + dot.join(p) + '"')
