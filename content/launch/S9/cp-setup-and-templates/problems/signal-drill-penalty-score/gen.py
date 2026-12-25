import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind in ("big", "over", "one") else rng.randint(1, n)
    drills = {"one": 1, "big": max(1, size // 3), "over": size, "few": 2}.get(kind, 4)
    base = rng.randint(1, 10**9 - 10**5) if kind != "small" else 1
    f = rng.choice([0, 1, 5]) if kind in ("small", "few") else 10**9
    pool = [rng.randint(1, 10**9) for _ in range(drills)]
    if kind == "over":
        pool = list(dict.fromkeys(pool))
    print(size, f)
    minute = base
    for i in range(size):
        minute += rng.choice([0, 1, 2])
        if kind == "over":
            print(minute, pool[i % len(pool)], "PASS")
        elif kind == "one":
            print(minute, pool[0], "PASS" if i == size - 1 else "FAIL")
        else:
            print(minute, rng.choice(pool), rng.choice(["PASS", "FAIL", "FAIL", "JAM"]))
