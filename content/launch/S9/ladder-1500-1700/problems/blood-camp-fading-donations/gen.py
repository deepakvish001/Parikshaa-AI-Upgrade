import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, n)
people = [(rng.randint(1, 30), rng.randint(0, 9)) for _ in range(n)]
if kind == "equalb":
    b = rng.randint(0, 9)
    people = [(rng.randint(1, 30), b) for _ in range(n)]
elif kind == "equala":
    people = [(20, rng.randint(0, 9)) for _ in range(n)]
elif kind == "negative":
    people = [(rng.randint(1, 5), rng.randint(5, 20)) for _ in range(n)]
    k = n
elif kind == "trade":
    people = []
    for _ in range(n):
        b = rng.randint(0, 9)
        people.append((10 + 4 * b + rng.randint(-2, 2), b))
    k = max(1, n // 2 + rng.randint(0, 1))
elif kind == "zero":
    people = [(rng.randint(1, 30), 0) for _ in range(n)]
elif kind == "large":
    people = [(rng.randint(1, 10**9), rng.randint(0, 10**6)) for _ in range(n)]
    k = n // 2
elif kind == "full":
    people = [(rng.randint(1, 100), rng.randint(900000, 10**6)) for _ in range(n)]
    k = n
elif kind == "rich":
    people = [(rng.randint(9 * 10**8, 10**9), rng.randint(0, 100)) for _ in range(n)]
    k = n
elif kind == "slope":
    people = []
    for _ in range(n):
        b = rng.randint(0, 10**6)
        people.append((max(1, min(10**9, 400 * b + rng.randint(-1000, 1000))), b))
    k = n // 2
print(n, k)
for a, b in people:
    print(a, b)
