import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind.startswith("tiny"):
    n = rng.randint(3, 6)
elif kind.startswith("small"):
    n = rng.randint(7, 40)
elif kind.startswith("big"):
    n = 10**9 - rng.randint(0, 100)
else:
    n = rng.randint(100, 10**9)
if kind.endswith("near"):
    a = rng.randint(1, n - 2)
    b, c = a + 1, a + 2
elif kind.endswith("ends"):
    a, c = 1, n
    b = rng.randint(2, n - 1)
elif kind.endswith("leftside"):
    a = rng.randint(1, max(1, n // 10))
    c = rng.randint(n - n // 10 - 1, n)
    b = a + rng.randint(1, max(1, (c - a) // 4))
elif kind.endswith("rightside"):
    a = rng.randint(1, max(1, n // 10))
    c = rng.randint(n - n // 10 - 1, n)
    b = c - rng.randint(1, max(1, (c - a) // 4))
elif kind.endswith("centre"):
    a = rng.randint(1, max(1, n // 4))
    c = n + 1 - a
    b = (a + c) // 2 + rng.randint(0, 1)
else:
    a, b, c = sorted(rng.sample(range(1, n + 1), 3))
a, b, c = sorted({a, b, c}) if len({a, b, c}) == 3 and 1 <= min(a, b, c) and max(a, b, c) <= n else sorted(rng.sample(range(1, n + 1), 3))
print(n, a, b, c)
