import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, c, kind = A[1], A[2], A[3]
top = A[4]
a = [0] * n
b = [0] * n
if kind == "random":
    a = arr(n, 0, top)
    b = a[:]
    rng.shuffle(b)
elif kind == "sparse":
    total = rng.randint(1, top)
    for _ in range(total):
        a[rng.randrange(n)] += 1
        b[rng.randrange(n)] += 1
elif kind == "same":
    a = arr(n, 0, top)
    b = a[:]
elif kind == "near":
    a = arr(n, 0, top)
    b = a[:]
    k = max(2, n // 3)
    head = b[:k]
    rng.shuffle(head)
    b[:k] = head
elif kind == "right":
    for i in range(n // 2):
        a[i] = top
        b[n - 1 - i] = top
elif kind == "left":
    for i in range(n // 2):
        b[i] = top
        a[n - 1 - i] = top
elif kind == "ends":
    a[0] = top
    b[n - 1] = top
elif kind == "swapfar":
    a = arr(n, 0, top)
    b = a[:]
    a[n - 1] = top
    b[n - 1] = 0
    diff = sum(b) - sum(a)
    i = 0
    while diff != 0:
        if diff > 0:
            d = min(diff, top - a[i])
            a[i] += d
            diff -= d
        else:
            d = min(-diff, top - b[i])
            b[i] += d
            diff += d
        i += 1
print(n, c)
print(*a)
print(*b)
