import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**11
if kind in ("tiny", "never", "zero"):
    w = arr(n, 1, 7)
elif kind == "equal":
    w = [rng.randint(1, 5)] * n
elif kind == "two":
    w = [rng.choice([2, 5]) for _ in range(n)]
elif kind == "spread":
    w = arr(n, 1, 40)
elif kind == "near":
    w = arr(n, top - 20, top)
else:
    w = arr(n, 1, top)
choice = [rng.choice([-1, 0, 1, 1, -1]) for _ in w]
gap = sum(c * x for c, x in zip(choice, w))
d = abs(gap)
if kind == "never":
    w = [2 * x for x in w]
    d = 2 * rng.randint(0, 5) + 1
elif kind == "zero":
    d = 0
elif kind == "all":
    d = sum(w)
elif kind == "oneleft":
    d = sum(w) - w[rng.randrange(n)]
elif kind == "far":
    d = 2400000000000
elif kind == "tiny" and rng.random() < 0.5:
    d = rng.randint(0, 12)
print(n, d)
print(*w)
