import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**6
if kind == "small":
    t = arr(n, 1, 9)
    k = rng.randint(1, n)
elif kind == "two":
    t = [rng.choice([1, 100]) for _ in range(n)]
    k = rng.randint(1, max(1, n // 2))
elif kind == "equal":
    t = [rng.randint(1, 5)] * n
    k = rng.randint(1, n)
elif kind == "sorted":
    t = sorted(arr(n, 1, 30))
    k = rng.randint(1, max(1, n // 2))
elif kind == "large":
    t = arr(n, 1, big)
    k = rng.randint(2, 50)
elif kind == "one":
    t = arr(n, big - 100, big)
    k = 1
elif kind == "all":
    t = arr(n, 1, big)
    k = n
elif kind == "half":
    t = arr(n, big // 2, big)
    k = n // 2 - 1
else:
    t = [big if i % 7 == 0 else 1 for i in range(n)]
    k = n // 20
print(n, k)
print(*t)
