import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def build(lengths):
    order = perm(sum(lengths))
    p = [0] * len(order)
    s = 0
    for size in lengths:
        g = order[s:s + size]
        s += size
        for j in range(size):
            p[g[j] - 1] = g[(j + 1) % size]
    return p

def fill(total, size):
    out = []
    while total >= size:
        out.append(size)
        total -= size
    return out + [1] * total

if kind == "random":
    p = perm(n)
elif kind == "one":
    p = build([n])
elif kind == "path":
    p = list(range(2, n + 1)) + [1]
elif kind == "home":
    p = list(range(1, n + 1))
elif kind == "pairs":
    p = build(fill(n, 2))
elif kind == "fours":
    p = build(fill(n, 4))
elif kind == "threes":
    p = build(fill(n, 3))
elif kind == "twoeven":
    a = 2 * (n // 4)
    p = build([x for x in [a, n - a - n % 2] if x] + [1] * (n % 2))
else:
    lengths = []
    left = n
    while left:
        x = rng.randint(1, max(1, min(left, 6)))
        lengths.append(x)
        left -= x
    p = build(lengths)
print(n)
print(*p)
