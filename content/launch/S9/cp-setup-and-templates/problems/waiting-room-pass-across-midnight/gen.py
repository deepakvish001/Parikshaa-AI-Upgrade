import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def show(x):
    return "%02d:%02d" % (x // 60, x % 60)
print(t)
for i in range(t):
    b = rng.randrange(1440)
    d = rng.randint(1, 2000)
    used = rng.randrange(1440)
    if kind == "edge":
        d = rng.randint(1, 1438)
        used = d + rng.choice([-1, 0, 1])
    elif kind == "midnight":
        b = rng.randint(1380, 1439)
        used = rng.randint(0, 120)
    elif kind == "short":
        d = rng.randint(1, 5)
        used = rng.randint(0, 8)
    elif kind == "same":
        used = rng.choice([0, 0, 1, 1439])
    print(show(b), show((b + used) % 1440), d)
