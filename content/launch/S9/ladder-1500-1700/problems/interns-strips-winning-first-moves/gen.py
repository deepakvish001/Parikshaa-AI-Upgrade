import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = rng.randint(1, 4)
a = arr(n, 1, 9)
if kind == "equal":
    a = [rng.randint(1, 8)] * n
elif kind == "bigk":
    k = rng.randint(10, 20)
elif kind == "one":
    k = 1
elif kind == "lost":
    a = (arr(n // 2 or 1, 1, 6) * 2)[:max(2, n - n % 2)]
    n = len(a)
elif kind == "large":
    k = rng.randint(1, 1000)
    a = arr(n, 1, 10**9)
elif kind == "huge":
    k = 10**9
    a = arr(n, 1, 10**9)
elif kind == "slow":
    k = 10**9 - rng.randint(0, 9)
    a = arr(n, 6 * 10**8, 10**9 - 10)
elif kind == "many":
    k = (1 << 20) - 1
    a = [1 << 18] * (n - 1) + [(1 << 18) + (1 << 20) * 3]
elif kind == "small":
    k = 1
    a = arr(n, 1, 10**9)
print(n, k)
print(*a)
