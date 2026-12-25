import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
span, high = A[2], A[3]
if kind == "random":
    L = rng.randint(1, high)
    R = L + rng.randint(0, span)
elif kind == "low":
    L = rng.randint(1, 20)
    R = L + rng.randint(0, span)
elif kind == "square":
    p = rng.choice([101, 997, 7919, 65537, 999983])
    while p * p > high:
        p = rng.choice([2, 3, 5, 7, 11, 13])
    L = max(1, p * p - rng.randint(0, span))
    R = max(p * p, L)
elif kind == "twos":
    x = 2 ** rng.randint(5, 39)
    while x > high:
        x //= 2
    L = max(1, x - rng.randint(0, span))
    R = x + rng.randint(0, 3)
elif kind == "full":
    R = high - rng.randint(0, 1000)
    L = R - span
elif kind == "first":
    L = 1
    R = 1 + span
print(L, R)
