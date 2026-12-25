import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "random":
    a = arr(n, 0, 6)
elif kind == "big":
    a = arr(n, 0, big)
elif kind == "odd":
    a = [big - 1] * n
elif kind == "even":
    a = [2 * rng.randrange(0, 5) for _ in range(n)]
elif kind == "one":
    a = [0] * n
    a[rng.randrange(n)] = 1
else:
    a = [(i % 2) for i in range(n)]
print(n)
print(*a)
