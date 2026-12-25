import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def show(m):
    return "%02d:%02d" % (m // 60, m % 60)
now = rng.randrange(1440)
out = [now]
for i in range(n - 1):
    if kind == "close":
        step = rng.randint(1, 90)
    elif kind == "same":
        step = 1440
    elif kind == "mix":
        step = rng.choice([1440, rng.randint(1, 3), rng.randint(1430, 1439)])
    elif kind == "minute":
        step = 1
    elif kind == "back":
        step = rng.randint(1380, 1439)
    else:
        step = rng.randint(1, 1440)
    out.append((out[-1] + step) % 1440)
print(n)
for m in out:
    print(show(m))
