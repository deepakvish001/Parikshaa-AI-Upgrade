import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
s = []
def shift(top):
    a, b = sorted(rng.sample(range(0, top + 1), 2))
    return (a, b)
k = rng.randint(1, 3)
d = rng.randint(1, 5)
if kind == "mix":
    s = [shift(16) for _ in range(n)]
elif kind == "one":
    s = []
    for _ in range(n):
        a = rng.randrange(0, 30)
        s.append((a, a + rng.randint(1, 3)))
    k = 1
    d = rng.randint(1, 9)
elif kind == "two":
    s = [(0, 20)]
    for _ in range(n - 1):
        a = rng.randrange(0, 18)
        s.append((a, a + rng.randint(1, 3)))
    k = 2
    d = rng.randint(1, 8)
elif kind == "long":
    s = [shift(14) for _ in range(n)]
    d = rng.randint(14, 25)
elif kind == "same":
    v = shift(12)
    s = [v] * n
    k = rng.choice([n, n + 1])
elif kind == "over":
    s = [shift(12) for _ in range(n)]
    k = n + 1
elif kind == "gaps":
    s = [(3 * i + 1, 3 * i + 3) for i in range(n)]
    rng.shuffle(s)
    k = 1
    d = B
elif kind == "dips":
    s = [(0, B)] + [(3 * i + 1, 3 * i + 3) for i in range(n - 1)]
    k = 2
    d = B
elif kind == "far":
    s = [(0, 1), (B - 1, B)] + [shift(B) for _ in range(n - 2)]
    k = 1
    d = B
elif kind == "walls":
    s = []
    for i in range(n):
        a = i * 20000 + rng.randrange(0, 5000)
        s.append((a, a + rng.randint(1000, 14000)))
    k = 1
    d = rng.randint(1000, 30000)
elif kind == "huge":
    s = [(0, B)] * n
    k = n + 1
    d = B
else:
    s = [shift(B) for _ in range(n)]
    k = rng.choice([1, n // 4, n // 2])
    d = rng.randint(1, B)
print(n, max(1, min(k, n + 1)), d)
for p in s:
    print(*p)
