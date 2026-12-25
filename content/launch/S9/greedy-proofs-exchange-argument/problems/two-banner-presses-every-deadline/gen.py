import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "small" or kind == "tight":
    total = 0
    for i in range(n):
        t = rng.randint(1, 6)
        total += t
        if kind == "small":
            d = rng.randint(t, t + 3 * n)
        else:
            d = max(t, (total + 1) // 2 + rng.randint(0, 2))
        rows.append((t, d, rng.randint(1, 9), rng.randint(1, 9)))
elif kind == "cheapa":
    for i in range(n):
        t = rng.randint(1, 5)
        rows.append((t, rng.randint(t, t + 2 * n), rng.randint(1, 3), rng.randint(10, 30)))
elif kind == "same":
    d = 2 * n + 2
    rows = [(rng.randint(1, 4), d, rng.randint(1, 5), rng.randint(1, 5)) for _ in range(n)]
elif kind == "no":
    rows = [(5, 9, rng.randint(1, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "wide":
    for i in range(n):
        t = rng.randint(1, 60)
        rows.append((t, rng.randint(max(t, 7000), 10**4), rng.randint(1, 10**6), rng.randint(1, 10**6)))
elif kind == "full":
    need = 2 * 10**4 // n
    for i in range(n):
        d = max(need, ((i // 2) + 1) * need)
        rows.append((need, min(10**4, d), rng.randint(1, 10**6), rng.randint(1, 10**6)))
elif kind == "dear":
    rows = [(33, 10**4, 10**6 - rng.randint(0, 5), 10**6 - rng.randint(0, 5)) for _ in range(n)]
else:
    for i in range(n):
        t = rng.randint(1, 80)
        rows.append((t, rng.randint(max(t, 100 + i * 20), min(10**4, 3000 + i * 40)), rng.randint(1, 10**6), rng.randint(1, 10**6)))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
