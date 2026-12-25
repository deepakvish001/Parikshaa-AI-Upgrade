import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "tiny":
    v = arr(n, 1, 5)
    g = arr(n, 0, 7)
    C = rng.randrange(0, sum(v) + 2)
    T = rng.randrange(0, 8)
elif kind == "exact":
    v = [rng.randrange(1, 4)] * n
    g = arr(n, 0, 3)
    C = v[0] * rng.randrange(0, n + 1)
    T = rng.choice([0, 1, 3])
elif kind == "zeromark":
    v = arr(n, 1, 20)
    g = [0] * n
    C = rng.randrange(0, sum(v) + 1)
    T = 0
elif kind == "impossible":
    v = arr(n, 1, 9)
    g = [2 * x for x in arr(n, 0, 15)]
    C = sum(v)
    T = 1
elif kind == "bits":
    v = arr(n, 1, big)
    g = [1 << (i % 30) for i in range(n)]
    pick = [i for i in range(n) if rng.random() < 0.5]
    T = 0
    for i in pick:
        T ^= g[i]
    C = sum(v[i] for i in pick)
elif kind == "few":
    v = arr(n, big - 3, big)
    g = [rng.choice([5, 9, 12]) for _ in range(n)]
    C = rng.randrange(n // 3, n) * big
    T = rng.choice([0, 5, 12])
elif kind == "all":
    v = arr(n, big - 5, big)
    g = [0] * n
    C = 40 * big
    T = 0
elif kind == "ones":
    v = [1] * n
    g = [1] * n
    C = n // 2
    T = 0
else:
    v = arr(n, 1, big)
    g = arr(n, 0, 1023)
    C = rng.randrange(0, sum(v) + 1)
    T = rng.randrange(0, 1024)
print(n, C, T)
print(*v)
print(*g)
