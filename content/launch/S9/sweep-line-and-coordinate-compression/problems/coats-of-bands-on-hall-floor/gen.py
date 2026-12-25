import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
W, H = rng.randint(2, 12), rng.randint(2, 12)
k = rng.randint(1, 4)
s = []
def band(t, size):
    a, b = sorted(rng.sample(range(0, size + 1), 2))
    return (t, a, b)
if kind == "mix":
    for _ in range(n):
        t = rng.randint(1, 2)
        s.append(band(t, W if t == 1 else H))
elif kind == "onedir":
    t = rng.randint(1, 2)
    s = [band(t, W if t == 1 else H) for _ in range(n)]
    k = rng.randint(1, 3)
elif kind == "same":
    v = band(1, W)
    u = band(2, H)
    s = [rng.choice([v, v, u]) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "full":
    s = [(t, 0, W if t == 1 else H) for t in (rng.randint(1, 2) for _ in range(n))]
    k = rng.choice([1, n, min(30000, n + 1)])
elif kind == "high":
    for _ in range(n):
        t = rng.randint(1, 2)
        s.append(band(t, W if t == 1 else H))
    k = n + 1
else:
    W, H = B - rng.randint(0, 99), B - rng.randint(0, 99)
    if kind == "big":
        for _ in range(n):
            t = rng.randint(1, 2)
            s.append(band(t, W if t == 1 else H))
        k = rng.choice([1, n // 4, n // 2])
    elif kind == "nested":
        for i in range(n):
            t = 1 + i % 2
            size = W if t == 1 else H
            s.append((t, i + 1, size - i - 1))
        k = rng.choice([2, n // 2])
    elif kind == "margin":
        for i in range(n):
            t = 1 + i % 2
            a = rng.randrange(0, 1000)
            s.append((t, a, a + rng.randint(1, 1000)))
        k = 1
    elif kind == "stripes":
        for i in range(n):
            t = 1 + i % 2
            a = (i // 2) * 60000 + 1
            s.append((t, a, a + 33333))
        k = 1
    else:
        v, u = (1, 1, W - 2), (2, 3, H - 4)
        s = [v if i % 2 else u for i in range(n)]
        k = n // 2 + 1
print(W, H, max(1, min(k, 30000)), len(s))
for p in s:
    print(*p)
