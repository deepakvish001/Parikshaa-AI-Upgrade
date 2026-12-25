import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top, c = A[3], A[4]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "max":
    a = [top] * n
elif kind == "one":
    a = [1] * (n - 1) + [top]
elif kind == "mult":
    base = rng.randint(1, max(1, top // 5))
    a = [base * rng.randint(1, max(1, top // base)) for _ in range(n)]
elif kind == "small":
    a = arr(n, 1, min(top, 5))
    a[0] = top
elif kind == "high":
    a = [rng.randint(max(1, top - 5), top) for _ in range(n)]
print(n, c)
print(*a)
