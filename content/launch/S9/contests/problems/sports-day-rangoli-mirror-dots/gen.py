import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
dots = set()
def add(a, b):
    if len(dots) < n:
        dots.add((a, b))
B = 10**9
if kind == "small":
    while len(dots) < n:
        add(rng.randint(-4, 4), rng.randint(0, 2))
elif kind == "row":
    while len(dots) < n:
        add(rng.randint(-n, n), 7)
elif kind == "column":
    while len(dots) < n:
        add(3, rng.randint(-3 * n, 3 * n))
elif kind in ("mirror", "half", "stray"):
    s = rng.randint(-6, 6)
    s = s * 2 + (1 if kind == "half" else 0)
    big = n > 20
    R = 10**8 if big else 8
    rows = 40 if big else 3
    extra = 1 if n < 8 else max(1, n // 20)
    while len(dots) < n - extra:
        a, b = rng.randint(-R, R), rng.randint(0, rows)
        add(a, b)
        add(s - a, b)
    while len(dots) < n:
        if kind == "stray":
            add(rng.randint(B - 1000, B), rng.randint(0, rows))
        else:
            add(rng.randint(-R, R), rng.randint(0, rows))
elif kind == "cross":
    i = 0
    while len(dots) < n:
        a = rng.randint(1, 3 * n)
        add(a, i)
        add(-a, i + 1)
        i += 2
elif kind == "wide":
    while len(dots) < n:
        add(rng.randint(-B, B), -B)
elif kind == "ends":
    for i in range(n):
        add(B if i % 2 == 0 else -B, B - i // 2)
elif kind == "lower":
    i = 0
    while len(dots) < n:
        add(-B, i)
        add(-B + 1, i)
        i += 1
else:
    while len(dots) < n:
        add(rng.randint(-B, B), rng.randint(0, 5))
dots = list(dots)
rng.shuffle(dots)
print(n)
for a, b in dots:
    print(a, b)
