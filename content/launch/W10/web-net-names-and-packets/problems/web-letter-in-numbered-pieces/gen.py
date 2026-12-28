import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz0123456789-"
print(t)
for _ in range(t):
    total = top if kind in ("full", "fullgap", "fullcopies") else rng.randint(1, top)
    long = 8 if kind.startswith("full") else 3
    texts = ["".join(rng.choice(letters) for _ in range(rng.randint(1, long))) for _ in range(total)]
    come = list(range(1, total + 1))
    if kind in ("gap", "fullgap", "hidden") or (kind == "mix" and rng.random() < 0.5):
        lost = set(rng.sample(come, min(total, rng.randint(1, max(1, total // 3)))))
        come = [x for x in come if x not in lost]
    if kind == "none":
        come = []
    extra = 0
    if come and kind in ("mix", "copies", "gap"):
        extra = rng.randint(0, total)
    if come and kind == "hidden":
        extra = total - len(come) + rng.randint(0, 2)
    if come and kind in ("fullcopies", "fullgap"):
        extra = 2 * total - len(come)
    come += [rng.choice(come) for _ in range(extra)]
    if kind == "reverse":
        come.reverse()
    elif kind != "sorted":
        rng.shuffle(come)
    print(total, len(come))
    for x in come:
        print(x, texts[x - 1])
