import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]


def with_marks(p, width=30):
    x = 0
    for b in rng.sample(range(width), p):
        x += 1 << b
    return min(x, 10**9) if x <= 10**9 else with_marks(p, 29)


if kind == "small":
    a = arr(n, 0, 15)
elif kind == "pairs":
    a = arr(n // 2, 0, 15)
    a = a + a + arr(n - 2 * len(a), 0, 15)
    rng.shuffle(a)
elif kind == "full":
    a = [rng.choice([7, 15, 11, 14]) for _ in range(n)]
elif kind == "random":
    a = arr(n, 0, 10**9)
elif kind == "many":
    a = [with_marks(rng.randint(20, 28)) for _ in range(n)]
elif kind == "max":
    a = [2**29 - 1] * n
elif kind == "balanced":
    a = [with_marks(rng.randint(1, 28)) for _ in range(n // 2)]
    a = a + a + [0] * (n - 2 * len(a))
    rng.shuffle(a)
else:
    a = [0] * n
print(n)
print(*a)
