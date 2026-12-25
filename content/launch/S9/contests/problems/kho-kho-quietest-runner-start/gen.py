import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, D, kind = A[1], A[2], A[3]
top = 10**9
w = []
if kind == "small":
    for _ in range(n):
        l = rng.randint(1, 6)
        r = rng.randint(l, min(8, l + 3))
        s = rng.randint(0, D + 6)
        w.append((l, r, s, s + rng.randint(0, 4)))
elif kind == "cover":
    for _ in range(n):
        l = rng.randint(1, 3)
        r = l + rng.randint(0, 2)
        s = rng.randint(0, max(1, D // 2) + r)
        w.append((l, r, s, min(top, s + rng.randint(D // 3, D + 3))))
elif kind == "tile":
    step = max(1, (D + 1) // n)
    for i in range(n):
        lo = i * step
        hi = lo + step - 1 if i + 1 < n else D
        w.append((1, 1, min(top, lo + 1), min(top, max(lo, hi) + 1)))
    rng.shuffle(w)
elif kind == "free_at_end":
    step = max(1, D // n)
    for i in range(n):
        lo = min(i * step, D - 1)
        hi = min(D - 1, lo + step) if i + 1 < n else D - 1
        w.append((1, 1, lo + 1, max(lo, hi) + 1))
    rng.shuffle(w)
elif kind == "layers":
    half = n // 2
    step = max(1, (D + 1) // max(1, half))
    for i in range(n):
        k = i % max(1, half)
        lo = k * step
        hi = lo + step + rng.randint(0, step) if k + 1 < half else D
        w.append((1, 1, min(top, lo + 1), min(top, hi + 1)))
    rng.shuffle(w)
else:
    for _ in range(n):
        l = rng.randint(1, top)
        r = rng.randint(l, top)
        s = rng.randint(0, top)
        w.append((l, r, s, rng.randint(s, top)))
print(n, D)
for row in w:
    print(*row)
