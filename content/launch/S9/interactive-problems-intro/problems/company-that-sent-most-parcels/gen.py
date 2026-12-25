import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind, n = A[0], A[1], A[2]
big = 10**9 if n > 1000 else 9
if kind == "one":
    s = [rng.randint(1, big)] * n
elif kind == "distinct":
    s = rng.sample(range(1, max(n, 9) + 1), n)
elif kind == "two":
    s = [rng.randint(1, 2) for _ in range(n)]
else:
    main = rng.randint(1, big)
    if kind in ("maj", "latemaj", "earlymaj", "altmaj"):
        m = n // 2 + 1
    elif kind == "half":
        n += n % 2
        m = n // 2
    elif kind == "heavy":
        m = n - n // 10
    else:
        m = (n - 1) // 2
    other = []
    while len(other) < n - m:
        x = rng.randint(1, big)
        if x != main:
            other.append(x)
    if kind == "latemaj":
        s = other + [main] * m
    elif kind == "earlymaj":
        s = [main] * m + other
    elif kind == "altmaj":
        s = []
        for x in other:
            s += [main, x]
        s += [main] * (n - len(s))
    else:
        s = [main] * m + other
        rng.shuffle(s)
print(len(s))
print(*s)
