import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 0, hi)
else:
    a = [rng.randint(hi // 2, hi)] * n
    if kind in ("solved", "broken", "short"):
        for _ in range(n):
            i = rng.randrange(n)
            if a[i] >= 2 and a[i - 1] < hi and a[(i + 1) % n] < hi:
                a[i] -= 2
                a[i - 1] += 1
                a[(i + 1) % n] += 1
    if kind == "broken":
        # one piece changes hands: same total, wrong weighted sum
        i = max(range(n), key=lambda t: a[t])
        j = (i + rng.randint(1, n - 1)) % n
        if a[i] >= 1 and a[j] < hi:
            a[i] -= 1
            a[j] += 1
    if kind == "short":
        i = max(range(n), key=lambda t: a[t])
        a[i] -= min(a[i], 1)
print(n)
print(*a)
