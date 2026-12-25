import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
hi, tmax = A[4], A[5]
if kind == "equal":
    a = [hi] * n
elif kind == "inc":
    a = sorted(rng.randint(0, hi) for _ in range(n))
elif kind == "dec":
    a = sorted((rng.randint(0, hi) for _ in range(n)), reverse=True)
elif kind == "two":
    a = [rng.choice([0, hi]) for _ in range(n)]
elif kind == "tall":
    a = [0] * (n // 2) + [hi] * (n - n // 2)
    rng.shuffle(a)
else:
    a = [rng.randint(0, hi) for _ in range(n)]
asks = []
level = sorted(a)
for j in range(q):
    r = rng.random()
    if r < 0.3:
        k = rng.randint(1, n)
        need = level[k - 1] * k - sum(level[:k]) if n <= 50 else level[k - 1] * k - level[0] * k
        asks.append(min(tmax, max(1, need + rng.randint(-1, 2))))
    elif r < 0.6 and kind != "tall":
        asks.append(rng.randint(1, min(tmax, 3 * n)))
    else:
        asks.append(rng.randint(max(1, tmax // 2), tmax))
print(n, q)
print(*a)
print(*asks)
