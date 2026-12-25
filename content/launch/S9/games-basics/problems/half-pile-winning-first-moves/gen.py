import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def g(x):
    y = x + 1
    while y % 2 == 0:
        y //= 2
    return y // 2
def with_number(v, limit):
    x = 2 * v if v else 1
    while x * 2 + 1 <= limit and rng.random() < 0.7:
        x = 2 * x + 1
    return x
if kind == "small":
    a = [rng.randint(1, 8) for _ in range(n)]
elif kind == "even":
    a = [2 * rng.randint(1, 5) for _ in range(n)]
elif kind == "odd":
    a = [2 * rng.randint(0, 5) + 1 for _ in range(n)]
elif kind == "same":
    a = [rng.randint(2, 12)] * n
elif kind == "zero":
    vals = [rng.randint(0, 3) for _ in range(n - 1)]
    x = 0
    for v in vals:
        x ^= v
    a = [with_number(v, 14) for v in vals + [x]]
elif kind == "huge":
    a = [rng.randint(1, 10**18) for _ in range(n)]
elif kind == "ones":
    a = [2 ** rng.randint(1, 59) - 1 for _ in range(n - 1)] + [10**18]
elif kind == "evenbig":
    a = [2 * rng.randint(1, 5 * 10**17) for _ in range(n)]
elif kind == "zerobig":
    vals = [rng.randint(0, 2**56) for _ in range(n - 1)]
    x = 0
    for v in vals:
        x ^= v
    a = [with_number(v, 10**18) for v in vals + [x]]
elif kind == "all":
    v = rng.randint(2**50, 2**55)
    a = [2 * v] * (n if n % 2 else n - 1)
else:
    a = [10**18 - rng.randint(0, 3) for _ in range(n)]
rng.shuffle(a)
print(len(a))
print(*a)
