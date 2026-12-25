import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
s = []
k = rng.randint(1, max(1, min(n, 4)))
if kind == "few":
    s = [(rng.randint(1, min(n, 3)), *sorted(rng.sample(range(0, 13), 2))) for _ in range(n)]
    k = rng.randint(1, min(n, 3))
elif kind == "one":
    s = [(1, *sorted(rng.sample(range(0, 20), 2))) for _ in range(n)]
    k = rng.choice([1, min(n, 2)])
elif kind == "distinct":
    s = [(i + 1, *sorted(rng.sample(range(0, 15), 2))) for i in range(n)]
elif kind == "nested":
    for i in range(n):
        f = rng.randint(1, min(n, 3))
        a = rng.randint(0, 10)
        s.append((f, a, a + rng.choice([1, 2, 15])))
    k = rng.randint(1, min(n, 3))
elif kind == "allk":
    s = [(rng.randint(1, n), rng.randint(0, 3), rng.randint(5, 9)) for _ in range(n)]
    k = n
elif kind == "wide":
    s = [(i + 1, rng.randint(0, 5), B - rng.randint(0, 5)) for i in range(n)]
    k = n
elif kind == "comb":
    s = [(rng.randint(1, 3), i * 3, i * 3 + rng.randint(1, 8)) for i in range(n)]
    rng.shuffle(s)
    k = 2
elif kind == "cover":
    s = [(1 + i % 5, 0, B) if i < 5 else (rng.randint(1, 5), *sorted(rng.sample(range(0, B), 2))) for i in range(n)]
    k = 5
elif kind == "points":
    for i in range(n):
        a = rng.randrange(0, B - 1000)
        s.append((rng.randint(1, 20), a, a + rng.randint(1, 1000)))
    k = 1
else:
    m = rng.choice([3, 50, 1000])
    s = [(rng.randint(1, min(n, m)), *sorted(rng.sample(range(0, B), 2))) for _ in range(n)]
    k = rng.randint(1, min(n, m, 40))
print(n, k)
for p in s:
    print(*p)
