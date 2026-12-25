import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "never":
    a, b = 0, rng.randint(1, 10**9)
elif kind == "always":
    b = rng.randint(1, 10**9)
    a = b
elif kind == "half":
    a, b = 1, 2
elif kind == "big":
    b = 10**9
    a = rng.randint(10**8, 10**9 - 1)
else:
    b = rng.randint(2, 20)
    a = rng.randint(1, b - 1)
print(n, a, b, q)
for _ in range(q):
    if kind in ("big", "always", "wide"):
        l = rng.randint(0, n // 20)
        r = rng.randint(n - n // 20, n)
    else:
        pick = rng.random()
        l, r = sorted([rng.randint(0, n), rng.randint(0, n)])
        if pick < 0.2:
            r = l
        elif pick < 0.3:
            l = 0
        elif pick < 0.4:
            r = n
    print(l, max(l, r))
