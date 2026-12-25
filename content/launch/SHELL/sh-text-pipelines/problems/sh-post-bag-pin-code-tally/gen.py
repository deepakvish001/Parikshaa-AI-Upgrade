import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
def code():
    return rng.randint(100000, 999999)
if kind == "same":
    c = code()
    a = [c] * n
elif kind == "distinct":
    a = rng.sample(range(100000, 1000000), n)
else:
    pool = [code() for _ in range(2 if kind == "two" else max(1, n // 3) if kind == "mix" else 5)]
    a = [rng.choice(pool) for _ in range(n)]
    if kind == "sorted":
        a.sort()
print(n)
for x in a:
    print(x)
