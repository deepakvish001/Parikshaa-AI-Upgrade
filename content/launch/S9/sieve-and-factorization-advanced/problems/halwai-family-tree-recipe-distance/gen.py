import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = A[3]
primes = [p for p in range(999000, 1000001) if all(p % d for d in range(2, 1001))]
def smooth(ps):
    x = 1
    while True:
        p = rng.choice(ps)
        if x * p > top:
            return x
        x *= p
        if rng.random() < 0.08:
            return x
print(q)
for i in range(q):
    if kind == "random":
        a, b = rng.randint(1, top), rng.randint(1, top)
    elif kind == "small":
        a, b = smooth([2, 3, 5]), smooth([2, 3, 5])
    elif kind == "branch":
        base = smooth([5, 7])
        a = base * rng.choice([2, 3, 5])
        b = base * rng.choice([2, 3, 5, 7])
        a, b = min(a, top), min(b, top)
    elif kind == "same":
        a = rng.randint(1, top)
        b = a
    elif kind == "root":
        a, b = rng.randint(1, top), 1
    elif kind == "multiple":
        a = rng.randint(1, max(1, top // 6))
        b = a * rng.randint(2, 6)
        b = min(b, top)
    elif kind == "primes":
        a, b = rng.choice(primes), rng.choice(primes)
    elif kind == "deep":
        a, b = rng.choice([524288, 786432, 531441, 995328]), rng.choice([524288, 786432, 708588, 1000000])
    print(a, b)
