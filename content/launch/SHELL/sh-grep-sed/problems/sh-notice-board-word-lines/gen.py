import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
word = rng.choice(["test", "bus", "exam", "fee", "art"])
other = ["class", "monday", "sports", "hall", "library", "the", "for", "ten", "at", "noon"]
near = [word + "s", "re" + word, word + "2", "_" + word, word.capitalize(), word.upper(), word + "_1", "pre" + word + "ing"]
good = [word, word + ".", "re-" + word, "(" + word + ")", word + ",", word + "-day", word + "!"]
print(word)
for _ in range(n):
    toks = [rng.choice(other) for _ in range(rng.randint(0, 5))]
    pool = good if kind == "all" else near if kind == "none" else good + near
    how = 2 if kind == "twice" else 1 if kind in ("all", "none") else rng.randint(0, 2)
    for _ in range(how):
        toks.insert(rng.randint(0, len(toks)), rng.choice(pool))
    print(" ".join(toks))
