import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
p = [0] * n
order = list(range(1, n + 1))
rng.shuffle(order)


def ring(part):
    for i, x in enumerate(part):
        p[x - 1] = part[(i + 1) % len(part)]


if kind == "random":
    p = order
elif kind == "one":
    ring(order)
elif kind == "home":
    p = list(range(1, n + 1))
elif kind == "next":
    p = list(range(2, n + 1)) + [1]
else:
    s = 0
    while s < n:
        if kind == "twos":
            size = 2
        elif kind == "threes":
            size = 3
        elif kind == "evens":
            size = rng.choice([2, 4, 6])
        elif kind == "odds":
            size = rng.choice([1, 3, 5])
        else:
            size = rng.randint(1, 5)
        part = order[s:s + size]
        ring(part)
        s += len(part)
print(n)
print(*p)
