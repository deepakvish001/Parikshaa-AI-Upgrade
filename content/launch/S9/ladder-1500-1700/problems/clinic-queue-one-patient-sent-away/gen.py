import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top, big = 10**8, 10**5
if kind == "small":
    a = sorted(rng.randint(0, 20) for _ in range(n))
    d = [rng.randint(1, 8) for _ in range(n)]
elif kind == "together":
    a = [rng.randint(0, 3)] * n
    d = [rng.randint(1, 4) for _ in range(n)]
elif kind == "gaps":
    a = [i * 10 for i in range(n)]
    d = [rng.randint(1, 14) for _ in range(n)]
elif kind == "large":
    a = sorted(rng.randint(0, 10**6) for _ in range(n))
    d = [rng.randint(1, big) for _ in range(n)]
elif kind == "sparse":
    a = sorted(rng.randint(0, top) for _ in range(n))
    d = [rng.randint(1, 4000) for _ in range(n)]
elif kind == "busy":
    a = [top] * n
    d = [big] * n
else:
    a = [i * 1000 for i in range(n)]
    d = [999] * n
    a[-1] = top
    d[0] = big
print(n)
for x, y in zip(a, d):
    print(x, y)
