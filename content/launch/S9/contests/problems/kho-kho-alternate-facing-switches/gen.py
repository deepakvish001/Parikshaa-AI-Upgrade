import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def alternate(first):
    return ["LR"[(i + first) % 2] for i in range(n)]
if kind == "random":
    k = rng.randint(1, n)
    s = [rng.choice("LR") for _ in range(n)]
elif kind in ("solvable", "one", "three"):
    k = 1 if kind == "one" else 3 if kind == "three" else rng.choice((1, 3, 5))
    k = min(k, n)
    s = alternate(rng.randint(0, 1))
    for r in range(k):
        cells = list(range(r, n, k))
        letters = [s[i] for i in cells]
        rng.shuffle(letters)
        for i, c in zip(cells, letters):
            s[i] = c
elif kind == "even":
    k = min(n, rng.choice((2, 4)))
    s = alternate(rng.randint(0, 1))
    if rng.random() < 0.5 and n > 1:
        i, j = rng.sample(range(n), 2)
        s[i], s[j] = s[j], s[i]
elif kind == "blocks":
    k = 1
    s = ["R"] * (n // 2) + ["L"] * (n - n // 2)
elif kind == "counts":
    k = 1
    s = ["R"] * min(n, n // 2 + 2) + ["L"] * (n - min(n, n // 2 + 2))
elif kind == "cross":
    k = min(n, 3)
    s = alternate(0)
    if n >= 4:
        i = 1
        s[i], s[i + 1] = s[i + 1], s[i]
else:
    k = n
    s = alternate(rng.randint(0, 1)) if rng.random() < 0.5 else [rng.choice("LR") for _ in range(n)]
print(n, k)
print("".join(s))
