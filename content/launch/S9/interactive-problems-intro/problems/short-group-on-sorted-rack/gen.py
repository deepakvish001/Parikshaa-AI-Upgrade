import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
base = kind.replace("first", "").replace("last", "")
if base == "tiny":
    k, n = rng.randint(2, 4), rng.randint(1, 13)
elif base == "small":
    k, n = rng.randint(2, 7), rng.randint(14, 90)
elif kind == "shortonly":
    k = rng.randint(8, 20)
    n = rng.randint(1, k - 1)
elif base == "pairs":
    k, n = 2, rng.randrange(3, 200, 2)
elif kind in ("big2", "big2last", "big2first"):
    k, n = 2, 10**9 - 1 - 2 * rng.randint(0, 3)
elif kind == "bigk":
    k, n = 1000, 10**9 - rng.randint(1, 999)
elif kind == "pow":
    k = rng.randint(2, 9)
    n = (2 ** rng.randint(3, 26)) * k + rng.randint(1, k - 1)
else:
    k = rng.randint(2, 1000)
    n = rng.randint(10**6, 10**9 - 1000)
while n % k == 0:
    n += 1
groups = (n + k - 1) // k
if kind.endswith("first"):
    j = 0
elif kind.endswith("last"):
    j = groups - 1
else:
    j = rng.randrange(groups)
print(n, k, j, rng.randint(0, 1000))
