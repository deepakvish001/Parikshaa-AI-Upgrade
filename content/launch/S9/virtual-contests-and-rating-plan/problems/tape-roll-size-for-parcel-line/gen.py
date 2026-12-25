import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, fee, holder, top = A[1], A[2], A[3], A[4], A[5]
if kind == "ones":
    a = [1] * n
elif kind == "equal":
    a = [top] * n
elif kind == "alt":
    a = [top if i % 2 == 0 else 1 for i in range(n)]
elif kind == "big":
    a = [rng.randint(1, 3) for _ in range(n)]
    a[rng.randrange(n)] = top
elif kind == "half":
    a = [rng.choice([top, top + 1]) for _ in range(n)]
else:
    a = [rng.randint(1, top) for _ in range(n)]
print(n, fee, holder)
print(*a)
