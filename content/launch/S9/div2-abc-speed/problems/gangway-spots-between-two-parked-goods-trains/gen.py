import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
if kind == "same":
    a = arr(n, 1, 10**6)
    b = list(a[:m]) + arr(max(0, m - n), 1, 10**6)
elif kind == "ones":
    a, b = [1] * n, [1] * m
elif kind == "big":
    a, b = [10**6] * n, [10**6] * m
elif kind == "twos":
    a, b = [2] * n, [3] * m
elif kind == "odd":
    a = [2] * n
    b = [1] + [2] * (m - 1)
elif kind == "endmeet":
    b = arr(m, 1, 9)
    a = [sum(b)]
    n = 1
elif kind == "regroup":
    a, b = [], []
    while len(a) < n and len(b) < m:
        total = rng.randint(2, 8)
        for side, limit in ((a, n), (b, m)):
            rest = total
            while rest and len(side) < limit:
                piece = rng.randint(1, rest)
                side.append(piece)
                rest -= piece
    n, m = len(a), len(b)
else:
    a, b = arr(n, 1, A[4]), arr(m, 1, A[4])
print(n, m)
print(*a)
print(*b)
