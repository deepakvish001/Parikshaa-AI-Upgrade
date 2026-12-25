import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, -5, 5)
elif kind == "tiny":
    a = [rng.choice([-1, 1]) for _ in range(n)]
elif kind == "zero":
    a = [rng.choice([0, 0, -1, 1, -2, 2]) for _ in range(n)]
elif kind == "lean":
    a = arr(n, -4, 6)
elif kind == "balanced":
    a = arr(n, -6, 6)
    a[rng.randrange(n)] -= sum(a)
    a = [max(-10**6, min(10**6, x)) for x in a]
elif kind == "hurdles":
    a = arr(n, 0, 4)
    for _ in range(rng.randint(1, 3)):
        a[rng.randrange(n)] = -rng.randint(1, 3 * n)
elif kind == "allneg":
    a = arr(n, -9, -1)
elif kind == "random":
    a = arr(n, -10**6, 10**6)
elif kind == "good":
    a = arr(n, 0, 10**6)
elif kind == "fill":
    a = arr(n, -900000, 10**6)
elif kind == "late":
    a = [10**6] * (n - n // 3) + [-10**6] * (n // 3)
elif kind == "over":
    a = [10**6] * (n // 2) + [-10**6] * (n - n // 2)
elif kind == "one_big":
    a = [1] * n
    a[rng.randrange(n)] = -10**6
    a[rng.randrange(n)] = -(n // 2)
else:
    a = [10**6] * n
    a[n // 2] = -10**6
print(n)
print(*a)
