import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def pairs(k):
    return [(rng.randint(1, n), rng.randint(1, n)) for _ in range(k)]
tracks = []
if kind == "small":
    q = [rng.choice([0, 0, 1, 1, 2, 3]) for _ in range(n)]
    tracks = pairs(rng.randint(0, n - 1))
elif kind == "ones":
    q = [1] * n
    tracks = pairs(rng.randint(0, 2))
elif kind == "hub":
    q = [1] * n
    q[rng.randrange(n)] = rng.randint(2, n)
    for i in rng.sample(range(n), n // 3):
        q[i] = 0
    tracks = pairs(rng.randint(0, 2))
elif kind == "dry":
    q = [0] * n
    for i in rng.sample(range(n), min(n, rng.randint(0, 2))):
        q[i] = rng.randint(1, 5)
elif kind == "huge":
    q = [10**9 - rng.randint(0, 3) for _ in range(n)]
    tracks = pairs(rng.choice([0, 1, n // 4]))
elif kind == "path":
    q = [rng.choice([0, 1]) for _ in range(n)]
    order = rng.sample(range(1, n + 1), n)
    tracks = [(order[i], order[i + 1]) for i in range(n - 1) if i % 500 != 499]
else:
    q = [0] * n
    for i in rng.sample(range(n), n // 2):
        q[i] = 1
    tracks = pairs(n // 3)
print(n, len(tracks))
print(*q)
for u, v in tracks:
    print(u, v)
