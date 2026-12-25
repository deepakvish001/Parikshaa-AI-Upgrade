import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "zero", "even", "tiny"):
    d = 1 if kind == "tiny" else rng.randint(1, max(1, n // 2))
    a = [rng.randint(0, 3 if n <= 5 else 2) for _ in range(n)]
    if kind == "zero":
        odd = [i for i in range(n) if (i // d) % 2 == 1]
        if odd:
            x = 0
            for i in odd[:-1]:
                x ^= a[i]
            a[odd[-1]] = x
    if kind == "even":
        for i in range(n):
            if (i // d) % 2 == 1:
                a[i] = 0
else:
    d = {"one": 1, "two": 2, "half": n // 2, "wide": rng.randint(100, 2000), "full": n}.get(kind.split("-")[0], rng.randint(1, 50))
    a = [rng.randint(0, 10**9) for _ in range(n)]
    odd = [i for i in range(n) if (i // d) % 2 == 1]
    if kind.endswith("-zero") and odd:
        for i in odd:
            a[i] = rng.randint(0, 2**29 - 1)
        x = 0
        for i in odd[:-1]:
            x ^= a[i]
        a[odd[-1]] = x
    if kind.endswith("-late") and odd:
        for i in odd:
            a[i] = 0
        a[odd[-1]] = 10**9
        for i in range(n):
            if (i // d) % 2 == 0:
                a[i] = 10**9 if i + d < n else a[i]
        for i in range(d, n):
            if (i // d) % 2 == 0 and i != n - 1:
                a[i] = 0
print(n, d)
print(*a)
