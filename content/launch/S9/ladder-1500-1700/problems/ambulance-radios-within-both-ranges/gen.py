import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 20) - 1
if kind == "tiny":
    c = arr(n, 0, 7)
    s = arr(n, 0, 7)
elif kind == "equal":
    c = [rng.randrange(0, 16)] * n
    s = arr(n, 0, 3)
elif kind == "flat":
    c = arr(n, 0, 31)
    s = [rng.randrange(0, 31)] * n
elif kind == "zero":
    c = arr(n, 0, 3)
    s = [0] * n
elif kind == "exact":
    c = [rng.choice([0, 12, 5]) for _ in range(n)]
    s = [rng.choice([12, 5, 9, 0]) for _ in range(n)]
elif kind == "mix":
    c = arr(n, 0, 255)
    s = [rng.choice([rng.randrange(0, 4), rng.randrange(200, 256)]) for _ in range(n)]
elif kind == "all":
    c = arr(n, 0, top)
    s = [top] * n
elif kind == "same":
    c = [top] * n
    s = arr(n, 0, top)
elif kind == "half":
    c = [rng.choice([0, 1 << 19]) for _ in range(n)]
    s = [rng.choice([(1 << 19) - 1, 1 << 19]) for _ in range(n)]
else:
    c = arr(n, 0, top)
    s = arr(n, top // 2, top)
print(n)
print(*c)
print(*s)
