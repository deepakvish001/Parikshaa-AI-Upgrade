import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pool = ["four", "six", "out", "wide", "run", "dot", "single", "bowled", "noball", "catch", "cheer", "over"]
m = max(1, n // 2) if kind == "copies" else n
come = list(range(1, m + 1))
if kind == "copies":
    come += [rng.randint(1, m) for _ in range(n - m)]
    rng.shuffle(come)
elif kind == "late":
    # Some pieces lost, some copied, all delayed by a few places.
    come = [x for x in come if rng.random() < 0.97]
    come += [rng.randint(1, m) for _ in range(n - len(come))]
    come = [x for _, x in sorted((x + rng.randint(0, 6), x) for x in come)]
elif kind == "early":
    # Everything in order, each piece sent again a little later.
    come = []
    for x in range(1, n // 2 + 2):
        come.append(x)
        if x > 2:
            come.append(x - rng.randint(0, 2))
    come = come[:n]
elif kind == "shuffle":
    rng.shuffle(come)
elif kind == "reverse":
    come.reverse()
elif kind == "firstlast":
    come = come[1:] + [1]
elif kind == "nofirst":
    come = [rng.randint(2, m + 1) for _ in range(n)]
elif kind == "blocks":
    # Blocks in which the first piece comes last.
    at, come = 1, []
    while at <= m:
        size = min(m - at + 1, rng.randint(1, max(2, min(400, m // 3))))
        block = list(range(at + 1, at + size))
        rng.shuffle(block)
        come += block + [at]
        at += size
elif kind == "far":
    come = [rng.choice([rng.randint(1, max(1, n // 3)), rng.randint(39000, 40000)]) for _ in range(n)]
words = {}
print(len(come))
for x in come:
    if x not in words:
        words[x] = rng.choice(pool)
    print(x, words[x])
