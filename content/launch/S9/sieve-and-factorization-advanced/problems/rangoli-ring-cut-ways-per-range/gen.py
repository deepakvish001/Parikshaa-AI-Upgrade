import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
primes = [p for p in range(2, top + 1) if all(p % d for d in range(2, int(p ** 0.5) + 1))] if top > 1 else [1]
def is_prime(v):
    return v > 1 and all(v % d for d in range(2, int(v ** 0.5) + 1))
if kind == "random":
    a = arr(n, 1, top)
elif kind == "primes":
    big = []
    v = top
    while len(big) < min(n, 6000) and v > 1:
        if is_prime(v):
            big.append(v)
        v -= 1
    a = [big[i % len(big)] for i in range(n)]
    rng.shuffle(a)
elif kind == "powers":
    pool = [b ** e for b in [2, 3, 5] for e in range(0, 17) if b ** e <= top]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "ladder":
    pw = [2 ** e for e in range(16, 0, -1) if 2 ** e <= top] or [1]
    a = [pw[i % len(pw)] for i in range(n)]
elif kind == "climb":
    pw = [2 ** e for e in range(1, 17) if 2 ** e <= top] or [1]
    a = [pw[i % len(pw)] for i in range(n)]
elif kind == "same":
    a = [rng.choice([1, top])] * n
elif kind == "rich":
    pool = [v for v in [30030, 39270, 65536, 59049, 83160, 98280, 99991, 99989, 2, 1] if v <= top] or [top]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [1] * n
    for i in rng.sample(range(n), max(1, n // 6)):
        a[i] = rng.randint(1, top)
print(n, q)
print(*a)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if i % 3 == 0:
        l, r = rng.randint(1, max(1, n // 20)), n - rng.randint(0, n // 20)
        l = min(l, r)
    if i % 13 == 1:
        r = l
    print(l, r)
