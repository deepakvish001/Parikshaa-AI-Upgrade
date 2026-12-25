import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = rng.randint(0, n)
m = rng.randint(0, n)
f = rng.randint(1, 20)
p = arr(n, 1, 40)
if kind == "equal":
    p = [rng.randint(1, 30)] * n
elif kind == "nocoupon":
    k = m = 0
elif kind == "flatonly":
    m = 0
elif kind == "halfonly":
    k = 0
elif kind == "all":
    k = rng.randint(0, n)
    m = n - k
elif kind == "few":
    k = rng.randint(0, n // 2)
    m = rng.randint(0, n // 2)
elif kind == "large":
    f = rng.randint(10**8, 5 * 10**8)
    p = arr(n, 1, 10**9)
    k, m = n // 3, n // 3
elif kind == "full":
    f = 4 * 10**8
    p = arr(n, 9 * 10**8, 10**9)
    k, m = n // 2, n - n // 2
elif kind == "asc":
    p = sorted(arr(n, 1, 10**9))
    f = 10**8
    k = m = n // 2
elif kind == "nothing":
    p = [10**9] * n
    f = 1
    k = m = 0
print(n, k, m, f)
print(*p)
