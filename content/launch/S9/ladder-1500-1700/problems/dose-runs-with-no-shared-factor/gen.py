import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
primes = []
x = 2
while len(primes) < 9600:
    if all(x % p for p in primes if p * p <= x):
        primes.append(x)
    x += 1
if kind == "small":
    a = arr(n, 1, 12)
elif kind == "mid":
    a = arr(n, 1, 100)
elif kind == "any":
    a = arr(n, 1, 10**6)
elif kind == "ones":
    a = [1] * n
elif kind == "primes":
    a = [rng.choice(primes[:max(3, n)]) for _ in range(n)]
elif kind == "distinct":
    a = [primes[i % len(primes)] for i in range(n)]
elif kind == "cycle":
    a = [primes[i % 40] if i % 3 else 1 for i in range(n)]
elif kind == "far":
    a = [1] * n
    a[0] = a[-1] = 999983
    a[n // 2] = 999983 if n > 4 else 2
elif kind == "same":
    a = [720720] * n
else:
    a = [rng.choice([1, 1, 1, 510510, 2, 3, 5, 1000000]) for _ in range(n)]
print(n)
print(*a)
