import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, when, kind = A[1], A[2], A[3]
if when == "small":
    t = rng.randint(1, 20)
elif when == "huge":
    t = rng.randint(10**17, 10**18)
elif when == "max":
    t = 10**18
elif when == "allbits":
    t = 2**59 - 1
elif when == "power":
    t = 2 ** rng.randint(1, 40)
else:
    t = rng.randint(21, 10**6)
if kind == "random":
    a = arr(n, 0, 10**6)
elif kind == "bits":
    a = arr(n, 0, 3)
elif kind == "one":
    a = [0] * n
    a[rng.randrange(n)] = rng.randint(1, 10**6)
elif kind == "ends":
    a = [0] * n
    a[0] = 999999
    a[-1] = 524288
else:
    a = [1000000] * n
print(n, t)
print(*a)
