import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n > 20
B = 10**9 if big or kind == "free" else 30
flags = ["0"] * n
d = rng.randint(1, 6)
x = sorted(rng.randint(0, 25) for _ in range(n))
if big:
    d = rng.randint(1, B)
    x = sorted(rng.randint(0, B) for _ in range(n))
if kind == "one":
    flags[rng.randrange(n)] = "1"
elif kind in ("some", "many"):
    p = 0.3 if kind == "some" else 0.7
    d = rng.randint(1, 3)
    x = sorted(rng.randint(0, 6 * n) for _ in range(n))
    flags = ["1" if rng.random() < p else "0" for _ in range(n)]
elif kind == "fit":
    d = rng.randint(1, 4) if not big else 15000
    x, at = [], rng.randint(0, 5)
    for i in range(n):
        x.append(at)
        at += d + rng.randint(0, 2)
    flags = [rng.choice("01") for _ in range(n)]
elif kind == "spread":
    d = rng.randint(2, 6) if not big else 20000
    mid = rng.randint(1, n)
    x = [(i // mid) * (d * mid) + rng.randint(0, 1) for i in range(n)]
    x.sort()
    for i in range(n):
        if i % mid == mid // 2 and rng.random() < 0.5:
            flags[i] = "1"
elif kind == "crowd":
    d = B
    x = [B // 2] * n
elif kind == "crowdhead":
    d = B
    x = [B] * n
    flags[0] = "1"
elif kind == "crowdtail":
    d = B
    x = [0] * n
    flags[n - 1] = "1"
elif kind == "clash":
    d = B // n
    x = sorted(rng.randint(0, B) for _ in range(n))
    x = [i * d for i in range(n)]
    x[n - 1] = x[n - 2]
    flags[0] = flags[n - 2] = flags[n - 1] = "1"
elif kind == "tight":
    d = B // n
    x = [i * d for i in range(n)]
    flags[0] = flags[n - 1] = "1"
elif kind == "late":
    d = 10**6
    x = [0] * (n // 2) + [B] * (n - n // 2)
    if big:
        x = [i * 10**4 for i in range(n)]
        x[n // 2:] = [x[n // 2]] * (n - n // 2)
print(n, d)
print(*x)
print("".join(flags))
