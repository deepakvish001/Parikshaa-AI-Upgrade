import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "allsame":
    fare = [A[3]] * n
    b = A[3] * rng.randint(0, n)
elif kind == "everything":
    fare = [10**6] * n
    b = 10**6 * (n - 1)
elif kind == "zero":
    fare = arr(n, 1, A[3])
    b = 0
elif kind in ("up", "down"):
    fare = sorted(arr(n, 1, A[3]), reverse=kind == "down")
    b = sum(fare) // 3
elif kind == "spike":
    fare = arr(n, 1, 3)
    for _ in range(max(1, n // 5)):
        fare[rng.randrange(n)] = rng.randint(50, 100)
    fare[0] = 100
    b = rng.randint(2, max(2, 2 * n // 3))
elif kind == "long":
    fare = [rng.randint(900000, 10**6) for _ in range(n)]
    b = sum(fare) * 3 // 4
else:
    fare = arr(n, 1, A[3])
    b = rng.randint(0, max(1, sum(fare) // 2))
print(n, b)
print(*fare)
