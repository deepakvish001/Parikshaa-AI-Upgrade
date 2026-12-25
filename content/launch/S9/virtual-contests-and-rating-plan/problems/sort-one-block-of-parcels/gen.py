import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, top = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "sorted":
    a = sorted(arr(n, 1, top))
elif kind == "reversed":
    a = sorted(arr(n, 1, top), reverse=True)
elif kind == "distinctrev":
    a = list(range(top, top - n, -1))
elif kind == "same":
    a = [top] * n
elif kind == "two":
    a = [rng.choice([1, top]) for _ in range(n)]
elif kind == "alt":
    a = [top if i % 2 == 0 else 1 for i in range(n)]
elif kind == "nearly":
    a = sorted(arr(n, 1, top))
    for _ in range(max(1, n // 1000)):
        i, j = rng.randrange(n), rng.randrange(n)
        a[i], a[j] = a[j], a[i]
elif kind == "mountain":
    half = sorted(arr(n // 2, 1, top))
    a = half + sorted(arr(n - n // 2, 1, top), reverse=True)
else:
    a = sorted(arr(n, 1, top))
    a[0], a[-1] = a[-1], a[0]
print(n)
print(*a)
