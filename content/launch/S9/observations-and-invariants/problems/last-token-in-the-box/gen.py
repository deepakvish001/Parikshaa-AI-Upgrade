import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "even":
    a = [2 * rng.randint(1, 5000) for _ in range(n)]
elif kind == "odd":
    a = [2 * rng.randint(1, 5000) - 1 for _ in range(n)]
elif kind == "one_odd":
    a = [2 * rng.randint(1, 5) for _ in range(n)]
    a[rng.randrange(n)] += 1
elif kind == "big":
    a = [10000 - rng.randint(0, 1) for _ in range(n)]
else:
    a = arr(n, 1, 9)
print(n, q)
print(*a)
for _ in range(q):
    if kind == "big":
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
