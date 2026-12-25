import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**8
total = 10**7
if kind == "small":
    xs = sorted(rng.sample(range(-8, 9), n))
    cs = arr(n, 1, 5)
elif kind == "ones":
    xs = sorted(rng.sample(range(-n, n + 1), n))
    cs = [rng.choice([1, 1, 1, 2]) for _ in range(n)]
elif kind == "dense":
    start = rng.randint(-20, 5)
    xs = list(range(start, start + n))
    cs = arr(n, 1, 4)
elif kind == "negative":
    xs = sorted(rng.sample(range(-60, -20), n))
    cs = arr(n, 1, 8)
elif kind == "chain":
    xs = [5 * i - 20 for i in range(n)]
    cs = [1] * (n - 1) + [20]
elif kind == "far":
    xs = sorted(rng.sample(range(-big, big), n))
    cs = arr(n, 1, total // n)
elif kind == "packed":
    xs = list(range(-big, -big + n))
    cs = [total // n] * n
elif kind == "singles":
    xs = sorted(rng.sample(range(-big, big), n))
    cs = [1] * n
elif kind == "cascade":
    xs = [-big + 2 * i for i in range(n - 1)] + [-big + 2 * n]
    cs = [1] * (n - 1) + [total - n]
elif kind == "near":
    xs = sorted(rng.sample(range(-4 * n, 4 * n), n))
    cs = arr(n, 1, 6)
else:
    xs = [big - 3 * (n - i) for i in range(n)]
    cs = arr(n, 1, 200)
print(n)
for i in range(n):
    print(xs[i], cs[i])
