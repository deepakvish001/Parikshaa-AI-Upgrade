import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, kind = A[1], A[2]
print(t)
budget = 50000
for case in range(t):
    top = 4
    if kind == "small":
        n = rng.randint(1, 5)
        k = rng.randint(1, n)
    elif kind == "all":
        n = rng.randint(1, 4)
        k = n
    elif kind == "almost":
        n = rng.randint(3, 5)
        k = n - 1
    elif kind == "pairs":
        n = rng.choice([4, 4, 5])
        k = 2
    elif kind == "one":
        n = rng.randint(1, 5)
        k = 1
    elif kind == "many":
        n = 5
        k = rng.randint(1, 4)
        top = 10**9
    else:
        n = 1000
        k = 999 if kind == "far" else rng.choice([2, 500, 998, 999])
        top = 10**9
    if kind == "all" and rng.random() < 0.4:
        a = [rng.randint(0, top)] * n
    elif kind == "far":
        a = [10**9 - rng.randint(0, 3) for _ in range(n)]
        a[rng.randrange(n)] = 0
    elif kind == "mixed":
        a = arr(n, 0, top)
    else:
        a = arr(n, 0, top)
    print(n, k)
    print(*a)
