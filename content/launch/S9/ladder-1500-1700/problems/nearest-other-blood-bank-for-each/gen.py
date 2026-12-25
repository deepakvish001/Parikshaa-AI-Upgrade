import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
top = 10**6
roads = []
if kind == "small":
    for _ in range(rng.randint(0, 2 * n)):
        u, v = rng.sample(range(1, n + 1), 2)
        roads.append((u, v, rng.randint(1, 9)))
    k = rng.randint(2, n)
    bank = rng.sample(range(1, n + 1), k)
elif kind == "line":
    order = perm(n)
    roads = [(order[i], order[i + 1], rng.randint(1, 9)) for i in range(n - 1)]
    k = rng.randint(2, max(2, n // 3))
    bank = rng.sample(range(1, n + 1), k)
elif kind == "ends":
    roads = [(i, i + 1, top) for i in range(1, n)]
    bank = [1, n]
elif kind in ("random", "few", "all"):
    for i in range(2, n + 1):
        roads.append((rng.randint(1, i - 1), i, rng.randint(1, top)))
    while len(roads) < min(4 * 10**4, 2 * n):
        u, v = rng.sample(range(1, n + 1), 2)
        roads.append((u, v, rng.randint(1, top)))
    k = n if kind == "all" else (3 if kind == "few" else n // 3)
    bank = rng.sample(range(1, n + 1), k)
elif kind == "hub":
    k = n // 4
    bank = list(range(2, k + 2))
    for b in bank:
        roads.append((1, b, top))
    for x in range(k + 2, n + 1):
        roads.append((1, x, 1))
elif kind == "split":
    half = n // 2
    for i in range(2, half + 1):
        roads.append((rng.randint(1, i - 1), i, rng.randint(1, 100)))
    for i in range(half + 2, n + 1):
        roads.append((rng.randint(half + 1, i - 1), i, rng.randint(1, 100)))
    bank = [1] + rng.sample(range(2, half + 1), min(half - 1, 200)) + [n]
elif kind == "none":
    bank = rng.sample(range(1, n + 1), n // 2)
rng.shuffle(roads)
rng.shuffle(bank)
print(n, len(roads), len(bank))
for r in roads:
    print(*r)
print(*bank)
