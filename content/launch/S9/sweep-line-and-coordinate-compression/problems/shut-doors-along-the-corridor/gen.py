import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
B = 10**6
L = rng.randint(n, n + 8)
def doorset(L, n):
    return sorted(rng.sample(range(1, L + 1), n))
if kind == "mix":
    d = []
    for p in doorset(L, n):
        a = rng.randrange(0, 20)
        d.append((p, a, a + rng.randint(1, 6)))
    s = [rng.randrange(0, 14) for _ in range(q)]
elif kind == "chain":
    ps = doorset(L, n)
    d, t = [], 2
    for p in ps:
        end = t + p + rng.randint(1, 3)
        d.append((p, max(0, t + p - rng.randint(0, 1)), end))
        t = end - p
    s = [rng.randrange(0, t + 3) for _ in range(q)]
elif kind == "edge":
    d = []
    for p in doorset(L, n):
        a = p + rng.randrange(0, 4)
        d.append((p, a, a + rng.randint(1, 3)))
    s = [rng.randrange(0, 6) for _ in range(q)]
elif kind == "wide":
    d = []
    for p in doorset(L, n):
        d.append((p, 0, rng.randint(1, 40)))
    s = [rng.randrange(0, 12) for _ in range(q)]
else:
    L = B
    ps = doorset(L, n)
    if kind == "open":
        d = [(p, 0, rng.randint(1, max(1, p // 2))) if p > 1 else (p, 0, 1) for p in ps]
        s = [rng.randint(0, B) for _ in range(q)]
    elif kind == "stair":
        ps = [(i + 1) * 30 for i in range(n)]
        d = [(p, p + i, p + i + 1) for i, p in enumerate(ps)]
        s = [rng.randint(0, 2) for _ in range(q)]
    elif kind == "late":
        ps = list(range(B - n + 1, B + 1))
        d = [(p, p - 800000 + i, p - 800000 + i + 3) if p >= 800000 else (p, 0, 1) for i, p in enumerate(ps)]
        s = [rng.randint(0, 30000) for _ in range(q)]
        d = [(p, a, min(b, B)) for p, a, b in d]
    elif kind == "far":
        d = []
        for p in ps:
            a = rng.randrange(0, B - 1)
            d.append((p, a, rng.randint(a + 1, B)))
        s = [rng.randint(0, B) for _ in range(q)]
    elif kind == "narrow":
        ps = [(i + 1) * 3 for i in range(n)]
        d = [(p, p + 2 * i, p + 2 * i + 3) for i, p in enumerate(ps)]
        s = [rng.randrange(0, 2 * n) for _ in range(q)]
    else:
        d = []
        for p in ps:
            a = rng.randrange(0, B - 1000)
            d.append((p, a, a + rng.randint(1, 1000)))
        s = [rng.randint(0, B) for _ in range(q)]
print(L, n, q)
for x in d:
    print(*x)
print(*s)
