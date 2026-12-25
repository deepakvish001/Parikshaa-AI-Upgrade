import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, shortest, m, kind = A[1], A[2], A[3], A[4]
if kind == "small":
    a = [rng.randint(-6, 6) for _ in range(n)]
elif kind == "zeros":
    a = [0] * n
elif kind == "neg":
    a = [rng.randint(-9, 1) for _ in range(n)]
elif kind == "swing":
    a = [rng.choice([1, -1]) * rng.randint(1, 3) for _ in range(n)]
elif kind == "big":
    a = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
elif kind == "bigmix":
    a = [rng.choice([-10**9, 10**9, rng.randint(-10**9, 10**9)]) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(1, 5)] * n
print(n, shortest, m)
print(*a)
