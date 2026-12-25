import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
big = 10**18
if kind == "tiny":
    length = [rng.randint(1, 4) for _ in range(n)]
elif kind == "one":
    length = [1] * n
elif kind == "huge":
    length = [rng.randint(10**9 - 5, 10**9) for _ in range(n)]
else:
    length = [rng.randint(1, 1000) for _ in range(n)]
before = [0]
for x in length:
    before.append(before[-1] + x)
period = before[-1]
print(n, q)
print(*length)
for _ in range(q):
    j = rng.choice([1, n, rng.randint(1, n)])
    if kind in ("tiny", "one") and 0 < top < 1000:
        l = rng.randint(1, top)
        r = rng.randint(l, top)
        if rng.random() < 0.5:
            k = rng.randint(0, 3)
            l = max(1, k * period + before[j - 1] + rng.choice([0, 1, 2]))
            r = max(l, (k + rng.randint(0, 2)) * period + before[j] + rng.choice([-1, 0, 1]))
    elif rng.random() < 0.5:
        l = rng.randint(1, 1000)
        r = big - rng.randint(0, 1000)
    else:
        k = rng.randint(0, (big - 2 * period) // period // 2)
        l = max(1, k * period + before[j - 1] + rng.choice([0, 1, 2]))
        r = max(l, (k + rng.randint(0, k + 1)) * period + before[j] + rng.choice([-1, 0, 1]))
        r = min(r, big)
    print(l, r, j)
