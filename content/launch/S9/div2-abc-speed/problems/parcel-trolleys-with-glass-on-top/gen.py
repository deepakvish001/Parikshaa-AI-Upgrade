import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
W = rng.randint(max(1, top // 2), top)
c = rng.randint(1, max(1, min(n, 6)))
glassy = 0.2
weight = [rng.randint(1, max(1, W // 2)) for _ in range(n)]
if kind == "count":
    weight = [1] * n
    W = max(W, n)
elif kind == "weight":
    c = n
    glassy = 0.0
    weight = [rng.randint(1, W) for _ in range(n)]
elif kind == "glass":
    glassy = 0.6
elif kind == "exact":
    W = 2 * max(1, top // 2)
    weight = [rng.choice([W // 2, W // 2, W]) for _ in range(n)]
elif kind == "heavy":
    weight[rng.randrange(n)] = W + rng.randint(1, 3)
elif kind == "huge":
    W, c, glassy = 2 * 10**9, n, 0.0
    weight = [rng.randint(12 * 10**8, 2 * 10**9) for _ in range(n)]
elif kind == "allone":
    W, c, glassy = 2 * 10**9, 10**5, 0.0
    weight = [20000] * n
elif kind == "allglass":
    c, glassy = n, 1.0
glass = "".join("1" if rng.random() < glassy else "0" for _ in range(n))
print(n, W, c)
print(*weight)
print(glass)
