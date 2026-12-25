import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
L = rng.randint(1, max(1, n // 3))
a = None
if kind == "small":
    a = arr(n, 0, 3)
elif kind == "wide":
    a = arr(n, 0, 1000)
elif kind == "equal":
    a = [rng.randint(0, 1000)] * n
elif kind == "two":
    a = [rng.choice([0, 1000]) for _ in range(n)]
elif kind == "rising":
    a = sorted(arr(n, 0, 1000))
elif kind == "falling":
    a = sorted(arr(n, 0, 1000), reverse=True)
elif kind == "long":
    L = rng.randint(max(1, n - 3), n)
    a = arr(n, 0, 1000)
else:
    L = 1
    a = arr(n, 0, 1000)
total = (n - L + 1) * (n - L + 2) // 2
where = A[3]
k = 1 if where == "first" else total if where == "last" else (total + 1) // 2 if where == "middle" else rng.randint(1, total)
print(n, L, k)
print(*a)
