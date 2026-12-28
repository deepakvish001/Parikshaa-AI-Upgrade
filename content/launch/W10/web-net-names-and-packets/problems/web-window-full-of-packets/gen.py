import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, k, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    m = n if kind in ("full", "slow", "eager", "burst") else rng.randint(1, n)
    d = rng.randint(1, 100 if n > 100 else 5)
    w = rng.randint(1, max(1, min(2000, m + 1)))
    limit = rng.randint(1, min(500, 4 * d + 6))
    top = max(1, 2 * m)
    if kind == "tight":
        limit = min(500, max(1, 2 * d + rng.choice([-1, 0, 0, 0, 1])))
        w = rng.randint(1, 5)
    if kind == "eager":
        limit = rng.randint(1, max(1, 2 * d - 1))
    if kind == "single":
        w = 1
        limit = 2 * d + rng.randint(0, 3)
    if kind == "patient":
        limit = min(500, 2 * d + rng.randint(1, 6 * d))
        w = rng.randint(2, 2 * d + 2)
    if kind == "full":
        d, w, limit = rng.randint(20, 100), rng.randint(20, 300), rng.randint(200, 500)
    if kind == "slow":
        d, w, limit = 100, 1, 500
    many = rng.randint(0, k)
    if kind in ("full", "slow", "burst"):
        many = k
    if kind == "burst":
        first = rng.randint(1, max(1, m // 2))
        lost = list(range(first, first + many))
        limit = min(500, 2 * d + rng.randint(1, 20))
    elif kind == "last":
        lost = sorted(set(max(1, m - rng.randint(-2, 2)) for _ in range(many)))
        limit = 2 * d + rng.randint(1, 9)
    else:
        lost = sorted(rng.sample(range(1, max(top, many) + 1), min(many, max(top, many))))
    if kind == "none":
        lost = []
    print(m, w, d, limit, len(lost), *lost)
