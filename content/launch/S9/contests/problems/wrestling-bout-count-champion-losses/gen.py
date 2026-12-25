import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n_max, kind = A[1], A[2]
t = A[3]
print(t)
for _ in range(t):
    if kind == "tiny":
        n, k = rng.randint(2, 4), rng.randint(1, 4)
    elif kind == "two":
        n, k = 2, rng.randint(1, 5)
    elif kind == "one-life":
        n, k = rng.randint(2, 5), 1
    else:
        n, k = rng.randint(max(2, n_max // 2), n_max), rng.randint(max(1, n_max // 2), n_max)
    base = (n - 1) * k
    what = rng.randrange(6)
    if what == 0:
        m = base
    elif what == 1:
        m = base + k - 1
    elif what == 2:
        m = base + k
    elif what == 3:
        m = max(0, base - 1)
    elif what == 4:
        m = base + rng.randint(0, k - 1)
    else:
        m = rng.randint(0, base + 2 * k)
    print(n, k, m)
