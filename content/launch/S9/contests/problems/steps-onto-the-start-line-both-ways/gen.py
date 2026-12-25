import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, big, kind = A[1], A[2], A[3], A[4]
print(n, L)
if kind == "onbeat":
    moves = [rng.choice([-1, 1]) * L * rng.randint(1, max(1, big // L)) for _ in range(n)]
elif kind == "behind":
    moves = [-rng.randint(1, big) for _ in range(n)]
elif kind == "full":
    moves = [big] * n
elif kind == "swing":
    moves = [big if i % 2 == 0 else -big for i in range(n)]
else:
    moves = [rng.choice([-1, 1]) * rng.randint(1, big) for _ in range(n)]
print(*moves)
