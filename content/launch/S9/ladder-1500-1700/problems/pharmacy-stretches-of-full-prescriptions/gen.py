import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "one":
    k = 1
    w = [rng.randrange(1, 4)]
    a = [1] * n
elif kind == "two":
    k = 2
    w = [rng.randrange(1, 3), rng.randrange(1, 4)]
    a = arr(n, 1, 2)
elif kind == "ones":
    k = rng.randrange(2, 5)
    w = [1] * k
    a = arr(n, 1, k)
elif kind == "cycle":
    k = rng.randrange(2, 4)
    w = [rng.randrange(1, 4) for _ in range(k)]
    block = [j + 1 for j in range(k) for _ in range(w[j])]
    a = (block * (n // len(block) + 1))[:n]
elif kind == "blocks":
    k = 2
    w = [2, 3]
    a = []
    while len(a) < n:
        a += [rng.randrange(1, 3)] * rng.randrange(1, 8)
    a = a[:n]
elif kind == "eight":
    k = 8
    w = [1] * 8
    block = list(range(1, 9))
    a = []
    while len(a) < n:
        rng.shuffle(block)
        a += block
    a = a[:n]
elif kind == "huge":
    k = 3
    w = [10**5, 10**5, 10**5]
    a = arr(n, 1, 3)
elif kind == "never":
    k = 3
    w = [1, 1, 1]
    a = arr(n, 1, 2)
else:
    k = rng.randrange(3, 6)
    w = [rng.randrange(1, 3) for _ in range(k)]
    a = arr(n, 1, k)
print(n, k)
print(*w)
print(*a)
