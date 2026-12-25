import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
if kind == "same":
    one = "".join(rng.choice(letters[:2]) for _ in range(k))
    codes = [one] * n
elif kind == "swaps":
    base = "".join(rng.sample(letters, k))
    codes = []
    for _ in range(n):
        c = list(base)
        for _ in range(rng.randint(0, 2)):
            p, q = rng.randrange(k), rng.randrange(k)
            if rng.random() < 0.7 and p + 1 < k:
                q = p + 1
            c[p], c[q] = c[q], c[p]
        codes.append("".join(c))
elif kind == "one":
    codes = [letters[i % 36] * k for i in range(n)]
elif kind == "near":
    pos = k - 1
    codes = ["A" * pos + rng.choice(letters) for _ in range(n)]
else:
    pool = letters[:A[4]]
    codes = ["".join(rng.choice(pool) for _ in range(k)) for _ in range(n)]
print(n, k)
print("\n".join(codes))
