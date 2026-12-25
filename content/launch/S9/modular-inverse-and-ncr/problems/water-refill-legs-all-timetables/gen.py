import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
top = 10**9
if kind == "tiny":
    n = rng.randint(1, n)
    x = sorted(rng.sample(range(0, 14), n))
    k = rng.randint(1, n)
    L = rng.randint(0, 6)
elif kind == "even":
    n = rng.randint(2, n)
    step = rng.randint(1, 3)
    x = [i * step for i in range(n)]
    k = rng.randint(2, n)
    L = step * rng.randint(0, 3)
elif kind == "random":
    x = sorted(rng.sample(range(0, top), n))
    k = rng.randint(2, n)
    L = rng.randint(0, 3 * (top // n))
elif kind == "allfar":
    x = sorted(rng.sample(range(0, top), n))
    k = n // 2
    L = 0
elif kind == "halffar":
    x = [i * (top // n) for i in range(n)]
    k = n // 2
    L = x[n // 2]
elif kind == "smallk":
    x = sorted(rng.sample(range(0, top), n))
    k = 2
    L = top // 3
elif kind == "nofar":
    x = sorted(rng.sample(range(0, top), n))
    k = n // 3
    L = top
else:
    x = [top - n + 1 + i for i in range(n)]
    k = n - 1
    L = 1
print(n, k, L)
print(*x)
