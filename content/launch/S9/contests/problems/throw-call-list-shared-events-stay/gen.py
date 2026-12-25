import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    a = [rng.randint(1, 15) for _ in range(n)]
elif kind == "wide":
    a = [rng.randint(1, 10**6) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 10**6)] * n
elif kind == "sparse":
    a = [1 << rng.randrange(20) for _ in range(n)]
elif kind == "pairs":
    a = [(1 << rng.randrange(6)) | (1 << rng.randrange(6)) for _ in range(n)]
elif kind == "top":
    a = [(1 << 19) | rng.randint(1, 5000) if rng.random() < 0.5 else rng.randint(1, 5000) for _ in range(n)]
elif kind == "walker":
    a = [1 << 19] * (n - 30) + [rng.randint(1, 3) for _ in range(30)]
elif kind == "down":
    a = sorted((rng.randint(1, 63) for _ in range(n)), reverse=True)
else:
    a = [1] * (n - 1) + [2]
print(n)
print(*a)
