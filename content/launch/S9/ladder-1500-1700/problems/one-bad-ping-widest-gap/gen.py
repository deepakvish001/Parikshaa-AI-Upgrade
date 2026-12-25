import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    t = arr(n, 0, 12)
elif kind == "tiny":
    t = arr(n, 0, 2)
elif kind in ("clean", "badfirst", "badlast", "badmid", "badsecond", "same", "samebad"):
    d = rng.choice([2, 6, 30, 97, 1000]) if n > 100 else rng.randint(2, 9)
    top = 40 if n <= 100 else (10**9 - 1000) // d
    s = rng.randint(0, d - 1)
    t = [s + d * rng.randint(0, top) for _ in range(n)]
    if kind in ("same", "samebad"):
        t = [t[0]] * n
    at = {"badfirst": 0, "badlast": n - 1, "badmid": n // 2, "badsecond": 1, "samebad": rng.randrange(n)}.get(kind)
    if at is not None:
        t[at] = t[at] + 1
elif kind == "twobad":
    t = [6 * rng.randint(0, 30) for _ in range(n)]
    t[0] += 1
    t[-1] += 1
elif kind == "far":
    d = 999983
    t = [d * rng.randint(0, 1000) + 5 for _ in range(n)]
    t[rng.randrange(n)] = rng.randint(0, 10**9)
else:
    t = [0] * n
    t[-1] = 10**9
print(n)
print(*t)
