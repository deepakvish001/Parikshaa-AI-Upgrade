import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(2, 7)
    D = rng.randint(1, n - 1)
    L = rng.randint(2, n)
elif kind in ("least", "most", "below", "above"):
    n = rng.randint(4, 7)
    D = rng.randint(2, n - 2)
    extra, half = n - D - 1, D // 2
    least = 2 + (extra + half - 1) // half
    most = extra + 2
    L = {"least": least, "most": most, "below": max(2, least - 1), "above": min(n, most + 1)}[kind]
else:
    n = 50000
    if kind == "rand":
        D = rng.randint(1000, 25000)
        extra, half = n - D - 1, D // 2
        L = rng.randint(2 + (extra + half - 1) // half, extra + 2)
    elif kind == "star":
        D, L = 2, n - 1
    elif kind == "path":
        D, L = n - 1, 2
    elif kind == "longleast":
        D = 25001 + rng.randint(0, 1)
        extra, half = n - D - 1, D // 2
        L = 2 + (extra + half - 1) // half
    elif kind == "one":
        D, L = 33333, 3
    elif kind == "odd":
        D = 9
        extra, half = n - D - 1, D // 2
        L = 2 + (extra + half - 1) // half
    elif kind == "many":
        D = 20
        L = n - D + 1
    else:
        D, L = 1000, 2
print(n, D, L)
