import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


h, w, kind = A[1], A[2], A[3]
top = 10**11
if kind in ("tiny", "exact", "none"):
    g = [arr(w, 0, 6) for _ in range(h)]
elif kind == "equal":
    x = rng.randint(0, 4)
    g = [[x] * w for _ in range(h)]
elif kind == "zeros":
    g = [[0] * w for _ in range(h)]
elif kind == "spike":
    g = [arr(w, 0, 2) for _ in range(h)]
    d = (h + w - 2) // 2
    for i in range(h):
        if 0 <= d - i < w:
            g[i][d - i] = rng.randint(20, 30)
elif kind == "huge":
    g = [arr(w, top - 50, top) for _ in range(h)]
else:
    g = [arr(w, 0, top) for _ in range(h)]
i = j = 0
cost = g[0][0]
while i < h - 1 or j < w - 1:
    if j == w - 1 or (i < h - 1 and rng.random() < 0.5):
        i += 1
    else:
        j += 1
    cost += g[i][j]
B = cost
if kind == "tiny":
    B = max(0, cost + rng.randint(-4, 4))
elif kind == "none":
    B = sum(min(r) for r in g[:1])
    B = rng.randint(0, max(0, g[0][0]))
elif kind == "zeros":
    B = 0
elif kind == "spike":
    B = cost + rng.randint(-2, 6)
elif kind == "huge":
    B = 4 * 10**12
print(h, w, B)
for r in g:
    print(*r)
