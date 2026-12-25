import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind, mode = A[1], A[2], A[3], A[4]
small = [p for p in range(2, min(top, 2000) + 1) if all(p % q for q in range(2, int(p ** 0.5) + 1))] or [1]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "ones":
    a = [1] * n
elif kind == "twos":
    a = [2] * n
elif kind == "primes":
    a = [rng.choice(small) for _ in range(n)]
elif kind == "rich":
    pool = [v for v in [60, 120, 360, 840, 2520, 7560, 27720, 45360, 55440, 83160, 98280, 30030] if v <= top] or [top]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "sparse":
    a = [1] * n
    for i in rng.sample(range(n), max(1, n // 8)):
        a[i] = rng.randint(1, top)
elif kind == "same":
    a = [rng.choice([6, 12, top])] * n
else:
    pool = [v for v in [2, 3, 4, 8, 9, 16, 27, 5] if v <= top]
    a = [rng.choice(pool) for _ in range(n)]
if mode == "one":
    k = 1
elif mode == "two":
    k = 2
elif mode == "small":
    k = rng.randint(3, 40)
elif mode == "medium":
    k = rng.randint(50, 5000)
elif mode == "huge":
    k = 10 ** 12
elif mode == "exact":
    l = rng.randrange(n)
    r = min(n - 1, l + rng.randint(0, 5))
    power = {}
    for x in a[l:r + 1]:
        d = 2
        while x > 1:
            if d * d > x:
                d = x
            if x % d == 0:
                power[d] = power.get(d, 0) + 1
                x //= d
            else:
                d += 1
    k = 1
    for e in power.values():
        k *= e + 1
    k = min(k, 10 ** 12)
else:
    k = rng.randint(10 ** 9, 10 ** 12)
print(n, k)
print(*a)
