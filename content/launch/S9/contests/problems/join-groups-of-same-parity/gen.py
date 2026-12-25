import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    n = rng.randint(1, top) if kind != "one" else top
    if kind == "odd":
        a = [2 * rng.randint(0, (hi - 1) // 2) + 1 for _ in range(n)]
    elif kind == "even":
        a = [2 * rng.randint(1, hi // 2) for _ in range(n)]
    elif kind == "one-even":
        a = [2 * rng.randint(0, (hi - 1) // 2) + 1 for _ in range(n)]
        a[rng.randrange(n)] = 2 * rng.randint(1, hi // 2)
    else:
        a = arr(n, 1, hi)
    print(n)
    print(*a)
