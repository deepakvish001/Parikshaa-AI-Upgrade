import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "equal":
    a = [rng.randrange(0, 40)] * n
elif kind == "mid":
    a = arr(n, 0, 255)
elif kind == "zeros":
    a = [rng.choice([0, 0, 1, 2, 5, 12]) for _ in range(n)]
elif kind == "powers":
    a = [1 << rng.randrange(0, 30) for _ in range(n)]
elif kind == "half":
    a = [1] * (n // 2) + [1 << 29] * (n - n // 2)
    rng.shuffle(a)
elif kind == "full":
    a = [(1 << 30) - 1 - rng.randrange(0, 3) for _ in range(n)]
else:
    a = arr(n, 0, (1 << 30) - 1)
print(n)
print(*a)
