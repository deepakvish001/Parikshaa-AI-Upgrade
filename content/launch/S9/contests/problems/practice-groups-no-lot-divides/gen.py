import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 3 * 10**5
if kind == "small":
    a = arr(n, 1, 30)
elif kind == "tiny":
    a = arr(n, 1, 8)
elif kind == "same":
    a = [rng.randint(1, V)] * n
elif kind == "chain":
    a = [2 ** rng.randint(0, 18) for _ in range(n)]
elif kind == "branch":
    pool = [1, 2, 3, 6, 9, 18, 27, 54, 4, 34, 17, 68]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "distinct":
    a = list(range(1, n + 1))
    rng.shuffle(a)
elif kind == "upper":
    a = list(range(V - n + 1, V + 1))
    rng.shuffle(a)
elif kind == "bigprime":
    pool = [1, 101, 10403, 2, 202, 17 * 19, 17 * 19 * 23, 299999]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "smooth":
    pool = [2**i * 3**j * 5**k for i in range(19) for j in range(12) for k in range(8) if 2**i * 3**j * 5**k <= V]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = arr(n, 1, V)
print(len(a))
print(*a)
