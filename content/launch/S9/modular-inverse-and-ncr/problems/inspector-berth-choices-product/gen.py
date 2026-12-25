import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def val():
    if kind == "zeros":
        return rng.choice([0, 0, 1, 2, 5])
    if kind == "small":
        return rng.randint(0, 6)
    if kind == "ones":
        return 1
    if kind == "nonzero":
        return rng.randint(10**9 - 1000, 10**9)
    if kind == "mixed":
        return 0 if rng.random() < 0.0002 else rng.randint(1, 10**9)
    return rng.randint(0, 10**9)
print(n, q)
a = [val() for _ in range(n)]
if kind == "allzero":
    a = [0] * n
print(*a)
for k in range(q):
    if kind == "allzero":
        print(k % n + 1, rng.randint(1, 10**9))
    else:
        print(rng.randint(1, n), val())
