import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "tiny":
    a = arr(n, 0, 7)
    k = rng.randrange(1, n + 1)
elif kind == "dense":
    a = [rng.choice([7, 6, 5, 3]) for _ in range(n)]
    k = rng.randrange(1, n + 1)
elif kind == "one":
    a = arr(n, 0, 31)
    k = 1
elif kind == "all":
    a = arr(n, 0, 31)
    k = n
elif kind == "same":
    a = [rng.randrange(1, 16)] * n
    k = rng.randrange(1, n + 1)
elif kind == "few":
    a = arr(n, 0, 15)
    k = rng.randrange(2, 4) if n >= 3 else 1
elif kind == "odd":
    a = [rng.choice([1, 2, 3, 0]) for _ in range(n)]
    k = max(1, n // 2)
elif kind == "full":
    a = [top] * n
    k = n if A[3] == "n" else n // 2 + 1
elif kind == "alt":
    a = [top if i % 2 == 0 else 0 for i in range(n)]
    k = n // 2
elif kind == "mid":
    a = [rng.getrandbits(30) | rng.getrandbits(30) for _ in range(n)]
    k = n // 2
elif kind == "long":
    a = [top] + [0] * (n - 2) + [top]
    k = 2
else:
    a = arr(n, 0, top)
    k = rng.randrange(1, 20)
print(n, k)
print(*a)
