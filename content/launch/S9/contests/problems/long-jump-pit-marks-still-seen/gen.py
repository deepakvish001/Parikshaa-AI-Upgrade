import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    w = rng.randint(1, 5)
    x = [rng.randint(1, 10) for _ in range(n)]
elif kind == "few":
    w = rng.randint(2, 6)
    x = [rng.choice([3, 5, 8]) for _ in range(n)]
elif kind == "up":
    w = rng.randint(2, 50)
    x = sorted(rng.randint(1, 5 * n) for _ in range(n))
elif kind == "down":
    w = rng.randint(2, 50)
    x = sorted((rng.randint(1, 5 * n) for _ in range(n)), reverse=True)
elif kind == "same":
    w = top
    x = [rng.randint(1, top)] * n
elif kind == "apart":
    w = 3
    x = [3 * i + 1 for i in perm(n)]
elif kind == "huge":
    w = top
    x = [top - rng.randint(0, 5 * n) for _ in range(n)]
elif kind == "squeeze":
    w = 1000
    x = [rng.randint(1, 3 * n) for _ in range(n - 1)] + [top]
else:
    w = rng.randint(1, top)
    x = [rng.randint(1, top) for _ in range(n)]
print(n, w)
print(*x)
