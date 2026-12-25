import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = A[3]
def build(ps):
    x = 1
    while True:
        p = rng.choice(ps)
        if x * p > top or rng.random() < 0.15:
            return x
        x *= p
if kind == "random":
    a = arr(n, 1, top)
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "two":
    u, v = rng.randint(1, top), rng.randint(1, top)
    a = [rng.choice([u, v]) for _ in range(n)]
elif kind == "smooth":
    a = [build([2, 3]) for _ in range(n)]
elif kind == "half":
    a = [rng.choice([8, 9, 12]) if rng.random() < 0.5 else 1 for _ in range(n)]
    a = [min(x, top) for x in a]
elif kind == "coprime":
    a = [rng.choice([p for p in [2, 3, 5, 7, 11, 13] if p <= top]) for _ in range(n)]
elif kind == "primes":
    flag = bytearray([1]) * (top + 1)
    ps = []
    for p in range(2, top + 1):
        if flag[p]:
            ps.append(p)
            flag[p * p::p] = bytes(len(range(p * p, top + 1, p)))
    rng.shuffle(ps)
    a = [ps[i % len(ps)] for i in range(n)]
elif kind == "powers":
    a = [2 ** rng.choice([0, 19]) for _ in range(n)]
print(n)
print(*a)
