import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 10**4
if kind == "small":
    a = arr(n, 0, 3)
elif kind == "built":
    level = 3
    while True:
        c = arr(n - 1, 0, 1)
        a = [level - (c[i - 1] if i else 0) - (c[i] if i < n - 1 else 0) for i in range(n)]
        if min(a) >= 0:
            break
elif kind == "large_built":
    level = V
    c = arr(n - 1, 0, V // 2)
    a = [level - (c[i - 1] if i else 0) - (c[i] if i < n - 1 else 0) for i in range(n)]
elif kind == "equal":
    a = [rng.randint(0, 3)] * n
elif kind == "tall":
    if n % 2 == 1:
        a = [V if i % 2 == 0 else 0 for i in range(n)]
    else:
        half = n // 2
        half -= half % 2
        a = [V if i % 2 == 0 else 0 for i in range(half)] + [0 if i % 2 == 0 else V for i in range(half)]
        a += [V] * (n - len(a))
elif kind == "low":
    a = [1 if i % 2 == 0 else 0 for i in range(n)]
    a[rng.randrange(n)] = 2
else:
    a = arr(n, 0, V)
print(len(a))
print(*a)
