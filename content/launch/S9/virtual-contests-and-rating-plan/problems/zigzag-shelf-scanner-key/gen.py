import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
bits = A[3]
top = 1 << bits
key = rng.randrange(top)
def zig(m):
    out = [rng.randrange(top)]
    for i in range(1, m):
        for attempt in range(60):
            v = rng.randrange(top)
            a, b = out[-1] ^ key, v ^ key
            if (a < b) == (i % 2 == 1) and a != b:
                break
        else:
            v = out[-2]
        out.append(v)
    return out
if kind == "random":
    x = [rng.randrange(top) for _ in range(n)]
elif kind == "equal":
    x = zig(n)
    i = rng.randrange(n - 1)
    x[i + 1] = x[i]
elif kind == "two":
    a, b = rng.sample(range(top), 2)
    x = [a if i % 2 == 0 else b for i in range(n)]
elif kind == "late":
    lo, hi = key, (top - 1) ^ key
    x = [lo if i % 2 == 0 else hi for i in range(n)]
    x[-1], x[-2] = x[-2], x[-1]
elif kind == "lowbit":
    base = rng.randrange(top >> 1) * 2
    x = [base ^ (i % 2) for i in range(n)]
else:
    half = top >> 1
    u = [rng.randrange(half) for _ in range(n)]
    x = [(u[i] if i % 2 == 0 else u[i] + half) ^ (key & half) for i in range(n)]
    if kind == "zig":
        x = zig(n)
print(n)
print(*x)
