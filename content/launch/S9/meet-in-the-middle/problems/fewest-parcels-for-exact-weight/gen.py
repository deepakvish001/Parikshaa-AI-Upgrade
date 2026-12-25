import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**11
if kind == "tiny":
    w = arr(n, 1, 8)
    t = rng.randint(1, sum(w) + 2)
elif kind == "equal":
    x = rng.randint(1, 5)
    w = [x] * n
    t = x * rng.randint(1, n) + rng.choice([0, 0, 0, 1])
elif kind == "two":
    w = [rng.choice([3, 5]) for _ in range(n)]
    t = rng.randint(1, sum(w))
elif kind == "planted":
    w = arr(n, 1, 30)
    t = sum(rng.sample(w, rng.randint(1, n)))
elif kind == "greedy":
    w = arr(n, 4, 12)
    t = sum(rng.sample(w, max(1, n // 2)))
elif kind == "big":
    w = arr(n, top // 2, top)
    t = sum(rng.sample(w, rng.randint(n // 3, 2 * n // 3)))
elif kind == "never":
    w = [2 * rng.randint(1, top // 2) for _ in range(n)]
    t = sum(w) // 2 | 1
elif kind == "all":
    w = arr(n, top // 2, top)
    t = sum(w)
elif kind == "pairs":
    w = [rng.choice([1000, 1000, 2000, 3000, 7000]) for _ in range(n)]
    t = sum(rng.sample(w, n // 2))
elif kind == "butone":
    w = arr(n, top - 1000, top)
    t = sum(w) - w[rng.randrange(n)]
else:
    w = arr(n, 1, top)
    t = rng.randint(1, sum(w))
print(n, t)
print(*w)
