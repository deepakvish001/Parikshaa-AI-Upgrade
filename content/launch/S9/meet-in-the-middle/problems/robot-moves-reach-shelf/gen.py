import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("tiny", "off"):
    d = arr(n, 1, 4)
elif kind == "ones":
    d = [1] * n
elif kind == "equal":
    d = [rng.randint(2, 6)] * n
elif kind == "even":
    d = [2 * rng.randint(1, 4) for _ in range(n)]
elif kind == "big":
    d = arr(n, 10**9 - 5, 10**9)
elif kind == "powers":
    d = [2 ** min(i, 29) for i in range(n)]
    rng.shuffle(d)
else:
    d = arr(n, 1, 10**9)
x = y = 0
for s in d:
    r = rng.randrange(4)
    x += [s, -s, 0, 0][r]
    y += [0, 0, s, -s][r]
if kind == "off":
    x += rng.choice([1, -1])
elif kind == "far":
    x, y = 3 * 10**10, -3 * 10**10
elif kind in ("ones", "equal") and len(A) > 3:
    x = y = 0
elif len(A) > 3:
    x, y = (sum(d), 0) if A[3] == "edge" else (0, x)
print(n, x, y)
print(*d)
