import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, d, top, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    a = arr(n, 0, top)
elif kind == "same":
    a = [top] * n
elif kind == "late":
    # most pieces early, a few very late
    a = [rng.randint(0, max(0, top // 100)) for _ in range(n)]
    for _ in range(max(1, n // 50)):
        a[rng.randrange(n)] = top
elif kind == "spread":
    a = [min(top, i * d) for i in range(n)]
    rng.shuffle(a)
elif kind == "down":
    a = [max(0, top - i) for i in range(n)]
print(n, k, d)
print(*a)
