import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, s, kind = A[1], A[2], A[3]
def build(lengths):
    order = perm(sum(lengths))
    p = [0] * len(order)
    at = 0
    for size in lengths:
        g = order[at:at + size]
        at += size
        for j in range(size):
            p[g[j] - 1] = g[(j + 1) % size]
    return p

def fill(total, sizes):
    out = []
    while total:
        x = min(total, rng.choice(sizes))
        out.append(x)
        total -= x
    return out

if kind == "one":
    lengths = [n]
elif kind == "home":
    lengths = [1] * n
elif kind == "small":
    lengths = fill(n, [1, 2, 3])
elif kind == "trap":
    a = max(2, s // 2 + 1)
    half = s // 2
    if a + 2 * half <= n:
        lengths = [a, half, s - half] + [1] * (n - a - s)
        if a + s > n:
            lengths = fill(n, [a, half])
    else:
        lengths = fill(n, [3, 4, 5])
elif kind == "evens":
    lengths = [2] * (n // 2) + [1] * (n % 2)
elif kind == "distinct":
    lengths = []
    left = n
    size = 1
    while left >= size:
        lengths.append(size)
        left -= size
        size += 1
    if left:
        lengths[-1] += left
elif kind == "few":
    lengths = fill(n, [max(1, n // 7), max(1, n // 11), 7])
else:
    lengths = []
    left = n
    while left:
        x = rng.randint(1, left)
        lengths.append(x)
        left -= x
if s == 0:
    s = rng.randint(1, n)
print(n, s)
print(*build(lengths))
