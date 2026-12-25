import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, d, kind = A[1], A[2], A[3], A[4]
blocks = []
if kind in ("random", "exact"):
    width = max(1, t // max(1, 2 * n))
    for _ in range(n):
        s = rng.randint(1, t)
        blocks.append((s, min(t, s + rng.randint(0, width))))
    if kind == "exact":
        blocks = []
        at = 1
        while len(blocks) < n:
            at += rng.choice([0, d - 1, d, d, d + 1])
            if at > t:
                break
            end = min(t, at + rng.randint(0, 2))
            blocks.append((at, end))
            at = end + 1
elif kind == "nested":
    blocks.append((2 if t > 2 else 1, max(1, t // 2)))
    for _ in range(n - 1):
        s = rng.randint(1, max(1, t // 2))
        blocks.append((s, min(t, s + rng.randint(0, 1))))
elif kind == "touch":
    at = rng.randint(1, 3)
    while len(blocks) < n and at <= t:
        end = min(t, at + rng.randint(0, max(1, t // (2 * n + 1))))
        blocks.append((at, end))
        at = end + 1
elif kind == "far":
    for i in range(n):
        s = rng.randint(t // 2, t)
        blocks.append((s, min(t, s + rng.randint(0, 3))))
rng.shuffle(blocks)
print(len(blocks), t, d)
for s, e in blocks:
    print(s, e)
