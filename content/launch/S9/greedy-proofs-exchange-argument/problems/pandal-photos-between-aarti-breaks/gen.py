import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, kind = A[1], A[2], A[3], A[4]
acts, breaks = [], []
if kind == "random":
    for _ in range(n):
        x = rng.randint(1, top)
        acts.append((x, min(top, x + rng.randint(0, max(1, top // 3)))))
    for _ in range(m):
        x = rng.randint(1, top)
        breaks.append((x, min(top, x + rng.randint(0, max(0, top // 8)))))
elif kind == "nested":
    for i in range(n):
        if i % 2 == 0:
            x = rng.randint(1, max(1, top // 2))
            acts.append((x, rng.randint(max(x, top // 2), top)))
        else:
            x = rng.randint(1, top)
            acts.append((x, min(top, x + rng.randint(0, 2))))
    for _ in range(m):
        x = rng.randint(1, top)
        breaks.append((x, min(top, x + rng.randint(0, 2))))
elif kind == "chained":
    # breaks that overlap or touch one another, acts that end inside them
    x = 3
    for _ in range(m):
        w = rng.randint(0, 2)
        breaks.append((x, x + w))
        x = x + rng.randint(1, w + 1)
        if rng.random() < 0.25:
            x += 4
    top = max([top] + [b for _, b in breaks])
    for _ in range(n):
        a, b = breaks[rng.randrange(len(breaks))] if breaks else (1, top)
        r = rng.randint(a, b)
        acts.append((max(1, r - rng.randint(0, top // 2 + 1)), r))
    rng.shuffle(breaks)
elif kind == "long":
    breaks = [(2, top - 1)]
    for _ in range(n):
        acts.append((1, rng.randint(max(2, top - 1000), top - 1)))
    for _ in range(m - 1):
        x = rng.randint(2, top - 1)
        breaks.append((x, x))
elif kind == "apart":
    step = max(4, top // n)
    for i in range(n):
        x = 1 + i * step
        acts.append((x, x + 1))
    for i in range(min(m, n)):
        x = 2 + i * step
        breaks.append((x, x))
    rng.shuffle(acts)
print(len(acts), len(breaks))
for x, y in acts + breaks:
    print(x, y)
