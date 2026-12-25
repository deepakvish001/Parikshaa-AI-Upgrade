import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
p = [x + 1 for x in range(n)]
if kind in ("small", "one", "full", "two"):
    rng.shuffle(p)
    c = {"small": rng.randint(1, n), "one": 1, "full": n, "two": min(n, 2)}[kind]
elif kind == "sorted":
    c = rng.randint(1, n)
elif kind == "down":
    p.reverse()
    c = rng.randint(1, n)
elif kind == "rand":
    rng.shuffle(p)
    c = rng.randint(n // 4, n)
elif kind == "bigsorted":
    c = n
elif kind == "bigdown":
    p.reverse()
    c = n // 2
elif kind == "bighalf":
    c = n // 2
    rng.shuffle(p)
elif kind == "saw":
    c = 300
    p.sort(key=lambda v: (v % 301, v))
else:
    c = n
    p = p[1:] + p[:1]
print(n, c)
print(*p)
