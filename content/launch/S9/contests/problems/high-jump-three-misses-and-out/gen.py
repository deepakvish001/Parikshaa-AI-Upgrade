import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**9
if kind == "tiny":
    h = [rng.randint(1, 6) for _ in range(n)]
    r = [rng.randint(1, 7) for _ in range(q)]
elif kind == "up":
    h = sorted(rng.randint(1, max(3, n)) for _ in range(n))
    r = [rng.randint(1, max(3, n) + 1) for _ in range(q)]
elif kind == "down":
    h = sorted((rng.randint(1, max(3, n)) for _ in range(n)), reverse=True)
    r = [rng.randint(1, max(3, n) + 1) for _ in range(q)]
elif kind == "flat":
    h = [5] * n
    r = [rng.choice([4, 5, 6]) for _ in range(q)]
elif kind == "late":
    h = [1] * (n - 3) + [top] * 3 if n >= 3 else [top] * n
    r = [rng.choice([1, 2, top - 1, top]) for _ in range(q)]
elif kind == "spread":
    h = [1] * n
    for i in range(0, n, max(2, n // 5)):
        h[i] = rng.randint(5, 9)
    r = [rng.randint(1, 9) for _ in range(q)]
elif kind == "two":
    h = [1] * n
    for i in rng.sample(range(n), min(2, n)):
        h[i] = top
    r = [rng.randint(1, 5) for _ in range(q)]
else:
    h = [rng.randint(1, top) for _ in range(n)]
    r = [rng.randint(1, top) for _ in range(q)]
print(n, q)
print(*h)
print(*r)
