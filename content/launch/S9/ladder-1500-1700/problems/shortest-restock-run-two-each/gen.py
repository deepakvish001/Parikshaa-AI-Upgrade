import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
full = (1 << 20) - 1
if kind == "small":
    need = rng.randrange(1, 8)
    a = arr(n, 0, 7)
elif kind == "sparse":
    need = rng.randrange(1, 16)
    a = [rng.choice([0, 0, 0, 1, 2, 4, 8, 3]) for _ in range(n)]
elif kind == "one":
    need = 1
    a = [rng.choice([0, 0, 1]) for _ in range(n)]
elif kind == "skew":
    need = 3
    a = [rng.choice([1, 1, 1, 1, 1, 2, 0]) for _ in range(n)]
elif kind == "never":
    need = 5
    a = [1] * n
    a[rng.randrange(n)] = 5
elif kind == "wide":
    need = rng.randrange(1, 1 << 20)
    a = arr(n, 0, full)
elif kind == "ends":
    need = full
    a = [0] * n
    a[0] = a[-1] = full
elif kind == "far":
    need = full
    a = [1 << rng.randrange(0, 19) for _ in range(n)]
    for b in range(19):
        a[2 * b] = a[2 * b + 1] = 1 << b
    a[n // 2] = a[-1] = 1 << 19
else:
    need = full
    a = [full if rng.random() < 0.001 else rng.getrandbits(20) & rng.getrandbits(20) & rng.getrandbits(20) for _ in range(n)]
print(n, need)
print(*a)
