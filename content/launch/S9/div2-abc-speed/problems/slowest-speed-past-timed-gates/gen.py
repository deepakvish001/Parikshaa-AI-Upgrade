import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("small", "tight", "none", "equal"):
    d = arr(n, 1, 30)
    p = [rng.randint(1, 8)] * n if kind == "equal" else arr(n, 1, 9)
    v = rng.randint(1, 30)
    t = 0
    for a, b in zip(d, p):
        t = (t + b - 1) // b * b + (a + v - 1) // v
    if kind == "tight":
        H = t
    elif kind == "none":
        H = rng.randint(1, t)
    else:
        H = max(1, t + rng.randint(-3, 12))
else:
    if kind == "fast":
        d = [10**9] * n
        p = [1] * n
        H = n
    elif kind == "late":
        d = arr(n, 1, 10**9)
        p = [10**9] * n
        H = 10**15
    elif kind == "latetight":
        d = arr(n, 1, 10**9)
        p = [10**9] * n
        H = 10**9 * (n - 1) + 7
    else:
        d = arr(n, 1, 10**9)
        p = arr(n, 1, 10**5)
        H = rng.randint(10**9, 10**12)
print(n, H)
print(*d)
print(*p)
