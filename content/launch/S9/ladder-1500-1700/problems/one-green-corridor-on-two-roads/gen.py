import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
roads = []
def pair():
    return rng.sample(range(1, n + 1), 2)
if kind == "small":
    for _ in range(rng.randint(0, 2 * n)):
        u, v = pair()
        roads.append((u, v, rng.randint(1, 12)))
elif kind == "linked":
    for i in range(2, n + 1):
        roads.append((rng.randint(1, i - 1), i, rng.randint(1, 20)))
    for _ in range(rng.randint(0, n)):
        u, v = pair()
        roads.append((u, v, rng.randint(1, 20)))
elif kind == "twoways":
    mid = list(range(2, n))
    cut = len(mid) // 2
    for side, lo, hi in ((mid[:cut], 1, 4), (mid[cut:], 8, 12)):
        path = [1] + side + [n]
        for p, q in zip(path, path[1:]):
            roads.append((p, q, rng.randint(lo, hi)))
elif kind in ("random", "dense"):
    for i in range(2, n + 1):
        low = max(1, i - 50) if kind == "random" else 1
        roads.append((rng.randint(low, i - 1), i, rng.randint(1, top)))
    while len(roads) < 4 * 10**4:
        u, v = pair()
        roads.append((u, v, rng.randint(1, top)))
elif kind == "long":
    roads = [(i, i + 1, top) for i in range(1, n)]
elif kind == "hub":
    for x in range(3, n):
        roads.append((1, x, rng.randint(1, top)))
        roads.append((x, n, rng.randint(1, top)))
elif kind == "star":
    hub = 2
    roads.append((1, hub, top))
    roads.append((hub, n, top))
    for x in range(3, n):
        roads.append((hub, x, rng.randint(1, top)))
        roads.append((hub, x, rng.randint(1, top)))
elif kind == "cut":
    half = n // 2
    for i in range(2, half + 1):
        roads.append((rng.randint(1, i - 1), i, rng.randint(1, top)))
    for i in range(half + 2, n + 1):
        roads.append((rng.randint(half + 1, i - 1), i, rng.randint(1, top)))
rng.shuffle(roads)
print(n, len(roads))
for r in roads:
    print(*r)
