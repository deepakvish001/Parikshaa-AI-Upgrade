import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**11
if kind == "tiny":
    w = arr(n, 1, 6)
elif kind == "equal":
    w = [rng.randint(1, 5)] * n
elif kind == "two":
    w = [rng.choice([1, 4]) for _ in range(n)]
elif kind == "powers":
    w = [2**i for i in range(n)]
    rng.shuffle(w)
elif kind == "near":
    w = arr(n, top - 9, top)
elif kind == "oneheavy":
    w = arr(n, 1, 3)
    w[rng.randrange(n)] = top
else:
    w = arr(n, 1, top)
all_ = 2 ** (n - 1)
where = A[3] if len(A) > 3 else "any"
k = {"first": 1, "last": all_, "mid": max(1, all_ // 2), "second": min(2, all_), "nearlast": max(1, all_ - 1)}.get(where) or rng.randint(1, all_)
print(n, k)
print(*w)
