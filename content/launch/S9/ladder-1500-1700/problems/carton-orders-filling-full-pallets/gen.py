import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
divs = sorted({d for p in range(1, int(k ** 0.5) + 1) if k % p == 0 for d in (p, k // p)})
def one():
    if kind == "small":
        return rng.randint(1, 30)
    if kind == "any":
        return rng.randint(1, 10**9)
    if kind == "divs":
        return rng.choice(divs)
    if kind == "mult":
        d = rng.choice(divs)
        return d * rng.randint(1, max(1, 10**9 // d))
    if kind == "full":
        return k * rng.randint(1, max(1, 10**9 // k))
    if kind == "ones":
        return 1
    return rng.choice([2, 3, 4, 6, 8, 9, 12, 5, 7, 1])
lists = []
for _ in range(3):
    if kind == "alldivs":
        lists.append([divs[i % len(divs)] for i in range(n)])
    else:
        lists.append([one() for _ in range(n)])
print(n, k)
for values in lists:
    print(*values)
