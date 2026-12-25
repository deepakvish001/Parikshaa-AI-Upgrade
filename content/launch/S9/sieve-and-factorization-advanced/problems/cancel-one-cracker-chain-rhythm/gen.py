import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = A[3]
primes = []
if kind == "primes":
    flag = bytearray([1]) * (top + 1)
    for p in range(2, top + 1):
        if flag[p]:
            primes.append(p)
            flag[p * p::p] = bytes(len(range(p * p, top + 1, p)))
if kind == "random":
    a = arr(n, 1, top)
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "ones":
    a = [1] * n
    a[rng.randrange(n)] = rng.randint(1, top)
elif kind == "twice":
    half = arr((n + 1) // 2, 1, top)
    a = (half + half)[:n]
    rng.shuffle(a)
elif kind == "smooth":
    a = []
    for _ in range(n):
        x = 1
        while x * 5 <= top and rng.random() < 0.8:
            x *= rng.choice([2, 3, 5])
        a.append(x)
elif kind == "primes":
    a = [rng.choice(primes[-200:]) for _ in range(n)]
elif kind == "distinct":
    a = rng.sample(range(1, top + 1), n)
elif kind == "power":
    a = [2 ** rng.randint(0, 17) for _ in range(n - 2)] + [2 ** 19, 3 ** 12]
    rng.shuffle(a)
elif kind == "tail":
    a = [2] * (n - 1) + [top]
print(n)
print(*a)
