import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    if kind in ("small", "gcd", "edge"):
        m = rng.randint(1, 30)
        a = rng.randrange(m)
        s = rng.randrange(m)
        x = rng.randrange(m)
        if kind == "gcd":
            g = rng.choice([2, 3, 4, 6])
            m = g * rng.randint(1, 6)
            a = g * rng.randrange(m // g)
            s = rng.randrange(m)
            x = (s + g * rng.randrange(m // g)) % m if rng.random() < 0.7 else rng.randrange(m)
        lo = rng.randint(0, 200)
        hi = lo + rng.randint(0, 200)
        if kind == "edge":
            a = rng.choice([0, 0, 1 % m, m - 1])
            x = rng.choice([s, (s + a) % m])
            lo = rng.choice([0, 0, 1, m, 2 * m])
            hi = lo + rng.choice([0, 1, m - 1, m, 3 * m])
    else:
        if kind == "prime":
            m = 999999937
        elif kind == "pow2":
            m = 2 ** rng.randint(20, 29)
        elif kind == "even":
            m = 10**9
        elif kind == "tiny":
            m = rng.randint(1, 3)
        elif kind == "top":
            m = rng.choice([10**9, 999999937])
        else:
            m = rng.randint(10**8, 10**9)
        a = rng.randrange(m)
        s = rng.randrange(m)
        x = rng.randrange(m)
        if kind == "top":
            a, s, x = m - 1, m - 1, rng.choice([0, m - 2])
        if kind in ("pow2", "even") and rng.random() < 0.8:
            g = rng.choice([1, 2, 4, 16, 1024])
            a = a // g * g
            x = (s + (rng.randrange(m) // g) * g) % m
        lo = rng.choice([0, rng.randint(0, 10**12)])
        hi = rng.choice([10**12, rng.randint(lo, 10**12)])
        if kind == "tiny":
            lo, hi = rng.randint(0, 5), 10**12 - rng.randint(0, 5)
    print(m, a, s, x, lo, hi)
