import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, top, share, kind = A[1], A[2], A[3], A[4], A[5]
rows = []


def span(longest):
    s = rng.randint(1, top - 1)
    return s, min(top, s + rng.randint(1, longest))


if kind == "random":
    for _ in range(n):
        s, e = span(max(1, top // 2))
        rows.append((s, e, 1 if rng.randint(1, 100) <= share else 0))
elif kind == "touch":
    step = max(1, top // 10)
    for _ in range(n):
        a = rng.randint(0, 7)
        rows.append((1 + a * step, 1 + (a + rng.randint(1, 2)) * step, 1 if rng.randint(1, 100) <= share else 0))
elif kind == "long":
    # long bookings come early, many short ones later
    for i in range(n):
        if i < max(1, n // 3):
            s = rng.randint(1, max(1, top // 10))
            rows.append((s, rng.randint(top // 2, top), 0))
        else:
            s, e = span(max(1, top // 20))
            rows.append((s, e, 1 if rng.randint(1, 100) <= share else 0))
elif kind == "nest":
    # everyone overlaps at the middle
    for i in range(n):
        s = rng.randint(1, top // 2)
        rows.append((s, rng.randint(top // 2 + 1, top), 1 if i < k and share else 0))
elif kind == "over":
    for _ in range(n):
        s = rng.randint(1, top // 2)
        rows.append((s, rng.randint(top // 2 + 1, top), 1 if rng.randint(1, 100) <= share else 0))
rng.shuffle(rows)
print(n, k)
for row in rows:
    print(*row)
