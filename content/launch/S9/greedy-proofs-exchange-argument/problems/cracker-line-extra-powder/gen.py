import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, reach, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    xs = rng.sample(range(1, top + 1), n)
    rows = [(x, rng.randint(0, reach)) for x in xs]
elif kind == "long":
    # one early cracker reaches far over many short ones
    xs = sorted(rng.sample(range(1, top + 1), n))
    rows = [(x, rng.randint(0, reach)) for x in xs]
    rows[0] = (xs[0], max(1, (xs[-1] - xs[0]) // 2))
    rng.shuffle(rows)
elif kind == "far":
    xs = [1] + [top - i for i in range(n - 1)]
    rows = [(x, rng.randint(0, reach)) for x in xs]
    rng.shuffle(rows)
elif kind == "even":
    step = max(1, top // n)
    rows = [(1 + i * step, min(reach, step - 1)) for i in range(n)]
    rng.shuffle(rows)
print(n, m)
for x, r in rows:
    print(x, r)
