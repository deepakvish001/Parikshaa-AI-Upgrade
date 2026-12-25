import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, k, kind = A[0], A[1], A[2], A[3]
def word():
    return "".join(rng.choice("abcde") for _ in range(rng.randint(1, 4)))
if kind == "wide":
    ids = set()
    while len(ids) < m:
        ids.add(rng.randint(1, 10 ** rng.randint(1, 5)))
    ids = sorted(ids)
    rng.shuffle(ids)
else:
    top = max(15, 2 * m)
    ids = rng.sample(range(1, top + 1), m)
others = [x for x in (rng.randint(1, 100000) for _ in range(20)) if x not in set(ids)] or [100000]
print(m, k)
for i in ids:
    print(i, word())
for j in range(k):
    if kind == "one":
        who = ids[0]
    elif kind == "unknown":
        who = rng.choice(others)
    elif kind == "full" and j < m:
        who = ids[j]
    else:
        who = rng.choice(others) if rng.random() < 0.15 else rng.choice(ids)
    print(who, word())
