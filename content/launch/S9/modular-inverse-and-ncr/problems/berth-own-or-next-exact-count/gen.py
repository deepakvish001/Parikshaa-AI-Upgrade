import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if kind == "tiny":
    n = rng.randint(1, n)
    k = rng.randint(0, n)
elif kind == "small":
    k = rng.randint(0, 2)
elif kind == "random":
    n = rng.randint(n // 2, n)
    k = rng.randint(0, n // 1000)
elif kind == "zero":
    k = 0
elif kind == "one":
    k = 1
elif kind == "mid":
    k = n // 2
elif kind == "all":
    k = n
elif kind == "nearly":
    k = n - 1
else:
    k = rng.randint(0, 5)
print(n, k)
