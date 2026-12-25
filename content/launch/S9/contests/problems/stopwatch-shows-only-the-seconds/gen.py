import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
print(n, m)
if kind == "same":
    v = rng.randint(0, 59)
    print(*[v] * n)
elif kind == "zero":
    print(*[0] * n)
elif kind == "down":
    print(*[(59 - i) % 60 for i in range(n)])
elif kind == "up":
    print(*[(i + 1) * (m + 59) % 60 for i in range(n)])
else:
    print(*arr(n, 0, 59))
