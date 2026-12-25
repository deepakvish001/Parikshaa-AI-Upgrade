import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
M = 1 << 30
s = rng.randrange(M)
if kind in ("small", "dense"):
    s = rng.randrange(8)
    a = arr(n, 0, 4)
    b = arr(n, 0, 4)
elif kind == "nothing":
    a = [0] * n
    b = [0] * n
elif kind == "top":
    a = [rng.choice([M - 1, M // 2]) for _ in range(n)]
    b = [rng.choice([M - 1, M // 2]) for _ in range(n)]
elif kind == "bits":
    a = [1 << rng.randrange(30) for _ in range(n)]
    b = [1 << rng.randrange(30) for _ in range(n)]
else:
    a = arr(n, 0, M - 1)
    b = arr(n, 0, M - 1)
x = s
for i in range(n):
    x = (x + a[i]) % M if rng.random() < 0.5 else x ^ b[i]
t = x
if kind == "unreached":
    t = rng.randrange(M)
if kind == "nothing":
    t = s
print(n, s, t)
print(*a)
print(*b)
