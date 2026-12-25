import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def test(dmax=12, pmax=4, cmax=6):
    p = rng.randint(1, pmax)
    return [rng.randint(1, dmax), p, rng.randint(1, p), rng.randint(1, cmax)]
tests = [test() for _ in range(n)]
money = rng.randint(0, 15)
if kind == "poor":
    money = 0
elif kind == "rich":
    money = 1000
elif kind == "sameday":
    d = rng.randint(1, 8)
    for t in tests:
        t[0] = d
elif kind == "nocut":
    for t in tests:
        t[2] = t[1]
elif kind == "cheaplast":
    tests = []
    for i in range(n):
        tests.append([2 * (i + 1), 4, 1, max(1, n - i)])
    money = rng.randint(1, 3 * n)
elif kind == "tight":
    tests = [[rng.randint(1, 3), 4, 1, rng.randint(1, 3)] for _ in range(n)]
    money = rng.randint(0, 9)
elif kind == "big":
    tests = [test(10**8, 10**4, 10**6) for _ in range(n)]
    money = rng.randint(0, 10**12)
elif kind == "late":
    tests = [[rng.randint(1, 100), 10**4, rng.randint(1, 100), rng.randint(1, 10**6)] for _ in range(n)]
    money = rng.randint(10**10, 10**13)
elif kind == "broke":
    tests = [[1, 10**4, 1, 10**6] for _ in range(n)]
    money = 0
elif kind == "full":
    tests = [[1, 10**4, 1, 10**6] for _ in range(n)]
    money = 10**15
elif kind == "cheapfirst":
    tests = [[5000 * (i + 1), 10**4, 1, i // 40 + 1] for i in range(n)]
    money = 10**9
print(n, money)
for t in tests:
    print(*t)
