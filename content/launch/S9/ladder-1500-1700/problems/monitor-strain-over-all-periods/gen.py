import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 20) - 1
if kind == "tiny":
    f = arr(n, 0, 3)
elif kind == "zero":
    f = [0] * n
elif kind == "one":
    f = [rng.randrange(1, 8)] * n
elif kind == "small":
    f = arr(n, 0, 15)
elif kind == "high":
    f = [rng.choice([0, 1 << 19, 1 << 18, 3 << 18]) for _ in range(n)]
elif kind == "full":
    f = [top] * n
elif kind == "alt":
    f = [top if i % 2 == 0 else rng.randrange(0, 2) for i in range(n)]
elif kind == "sparse":
    f = [0] * n
    f[rng.randrange(n)] = top
else:
    f = arr(n, 0, top)
print(n)
print(*f)
