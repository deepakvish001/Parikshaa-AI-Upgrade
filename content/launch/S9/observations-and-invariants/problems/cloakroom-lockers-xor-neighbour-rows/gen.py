import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m = A[1], A[2], A[3]
if kind == "random":
    a = [rng.randint(0, m) for _ in range(n)]
elif kind == "zero":
    a = [0] * n
elif kind == "same":
    a = [m] * n
elif kind == "blocks":
    pref = [rng.randint(0, m) for _ in range(rng.randint(1, 3))]
    p = [rng.choice(pref) for _ in range(n)]
    a = [p[0]] + [p[i] ^ p[i - 1] for i in range(1, n)]
elif kind == "distinct":
    p = rng.sample(range(0, max(n, m) + 1), n)
    a = [p[0]] + [p[i] ^ p[i - 1] for i in range(1, n)]
elif kind == "lastfree":
    p = rng.sample(range(1, max(n, m) + 1), n - 1)
    p.append(rng.choice(p) if p else 0)
    a = [p[0]] + [p[i] ^ p[i - 1] for i in range(1, n)] if n > 1 else [p[0]]
a = [x if x <= 10**6 else 10**6 for x in a]
print(n)
print(*a)
