import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    a = arr(n, -1, 1)
elif kind == "zeros":
    a = [0 if rng.random() < 0.7 else rng.choice([-2, 2]) for _ in range(n)]
elif kind == "built":
    a = [0] * n
    for i in range(n - 2):
        d = rng.choice([0, 0, 1, -1, 2])
        for j in range(i, i + 3):
            a[j] += d
    if rng.random() < 0.5 and n > 1:
        a[rng.randrange(n)] += 1
elif kind == "pattern":
    block = arr(3, -3, 3)
    a = [block[i % 3] for i in range(n)]
elif kind == "flat":
    v = rng.choice([1, -1, 3, 10**6])
    a = [v] * n
elif kind == "empty":
    a = [0] * n
elif kind == "top":
    a = [10**6] * n
elif kind == "swing":
    a = [10**6 if (i // 3) % 2 == 0 else -(10**6) for i in range(n)]
elif kind == "wide":
    a = arr(n, -10**6, 10**6)
else:
    a = arr(n, -2, 2)
print(n)
print(*a)
