import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def val():
    if kind == "sparse":
        return rng.choice([0, 0, 0, 1])
    if kind == "ones":
        return 1
    if kind == "small":
        return rng.randint(0, 4)
    if kind == "big":
        return 1000
    if kind == "heavy":
        return rng.randint(900, 1000)
    return rng.randint(0, 1000)
print(n, q)
print(*[val() for _ in range(n)])
for _ in range(q):
    if kind in ("big", "heavy", "full"):
        l = rng.randint(1, max(1, n // 100))
        r = rng.randint(n - n // 100, n)
    elif rng.random() < 0.3:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 2))
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(l, max(l, r))
