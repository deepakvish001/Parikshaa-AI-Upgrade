import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
c = rng.randint(1, max(1, min(8, n)))
k = rng.randint(1, c)
free = 0.7
if kind == "free":
    free = 1.0
elif kind == "full":
    free = 0.0
elif kind == "wide":
    c = rng.randint(n, n + 3)
    k = rng.randint(1, max(1, n // 2))
    free = 0.85
elif kind == "toobig":
    k = c + rng.randint(1, 3)
    free = 0.95
elif kind == "whole":
    k = c
    free = 0.85
elif kind == "half":
    free = 0.5
chart = "".join("." if rng.random() < free else "X" for _ in range(n))
if kind == "bigwide":
    c, k, chart = n, n // 2, "." * n
elif kind == "bigone":
    c, k, chart = 1, 1, "." * n
elif kind == "walls":
    c, k, chart = 1000, 999, "." * n
print(n, c, k)
print(chart)
