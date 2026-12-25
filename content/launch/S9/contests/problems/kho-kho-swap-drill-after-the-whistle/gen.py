import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "tiny":
    n = rng.randint(1, 3)
elif kind in ("small", "ends", "exact", "zero"):
    n = rng.randint(2, 12)
elif kind == "one":
    n = 1
elif kind == "big":
    n = rng.randint(1, 10**9)
elif kind == "mid":
    n = rng.randint(2, 1000)
else:
    n = 10**9 - A[0] % 2
if kind == "limits":
    n = 10**9
elif kind == "single":
    n = 1
print(n, q)
for k in range(q):
    p = rng.randint(1, n)
    t = rng.randint(0, 60)
    if kind == "ends":
        p = rng.choice([1, n, max(1, n - 1), min(2, n)])
    elif kind == "exact":
        t = max(0, rng.randint(0, 6) * n + rng.choice([-1, 0, 1]))
    elif kind == "zero":
        t = rng.choice([0, 0, 1, 2])
    elif kind == "one":
        t = rng.randint(0, 200)
    elif kind in ("big", "mid"):
        t = rng.randint(0, 10**18)
    elif kind == "over":
        p = rng.randrange(2, 1000, 2)
        t = 2 * n * rng.randint(0, 4 * 10**8) + rng.randint(n, 2 * n - 1)
        t = min(t, 10**18)
    elif kind == "full":
        t = 10**18 - rng.randint(0, 1000)
    if kind == "limits":
        p, t = [1, n, n - 1][k % 3], 10**18 - k
    elif kind == "single":
        p, t = 1, 10**18 - k
    print(p, t)
