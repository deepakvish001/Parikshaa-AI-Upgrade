import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, kind = A[1], A[2], A[3]
REAL = [100, 101, 200, 201, 204, 206, 301, 302, 303, 304, 307, 308, 400, 401, 403, 404, 405, 409, 410, 418, 429, 500, 501, 502, 503, 504]
pool = list(range(100, 600))
if kind == "real":
    pool = REAL + [150, 226, 299, 399, 471, 499, 520, 599]
if kind == "high":
    pool = [c for c in pool if c % 100 >= 45]
if kind == "ends":
    pool = [c for c in pool if c % 100 in (0, 1, 98, 99)]
if kind == "oneclass":
    d = rng.randint(1, 5)
    pool = [c for c in pool if c // 100 == d]
from_ = [c for c in pool if c % 100] if kind in ("nohundred", "high") else pool
known = rng.sample(from_, min(k, len(from_)))
if kind == "sorted":
    known.sort()
log = [rng.choice(known) if known and rng.random() < 0.45 else rng.choice(pool) for _ in range(n)]
print(len(known))
print(*known)
print(n)
print(*log)
