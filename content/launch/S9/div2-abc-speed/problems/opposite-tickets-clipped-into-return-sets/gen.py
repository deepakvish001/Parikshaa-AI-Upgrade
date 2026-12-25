import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
hi = 10**6
if kind == "two":
    a, b = rng.randint(1, hi), rng.randint(1, hi - 1)
    if b >= a:
        b += 1
    rows = [(a, b) if rng.random() < 0.7 else (b, a) for _ in range(n)]
elif kind == "oneway":
    rows = [(1, 2)] * n
elif kind == "star":
    rows = [(1, i + 2) for i in range(n // 2)]
    rows += [(b, a) for a, b in rows]
    rows += [(1, 2)] * (n - len(rows))
    rng.shuffle(rows)
elif kind == "swapkey":
    rows = []
    for i in range(n):
        a = rng.randint(1, 1000)
        rows.append((a, a + 1000) if i % 2 == 0 else (a + 1000, a))
    rng.shuffle(rows)
else:
    k = A[3]
    rows = []
    for _ in range(n):
        a = rng.randint(1, k)
        b = rng.randint(1, k - 1)
        if b >= a:
            b += 1
        rows.append((a, b))
print(n)
for a, b in rows:
    print(a, b)
