import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "equal":
    a = [rng.randint(1, 10**9)] * n
elif kind == "two":
    a = [rng.choice([3, 8]) for _ in range(n)]
elif kind == "few":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "up":
    a = list(range(1, n + 1))
elif kind == "down":
    a = list(range(10**9, 10**9 - n, -1))
elif kind == "big":
    a = [rng.randint(10**9 - 10**6, 10**9) for _ in range(n)]
elif kind == "bigequal":
    a = [10**9] * n
elif kind == "distinct":
    a = rng.sample(range(1, 10**9 + 1), n)
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n)
print(*a)
