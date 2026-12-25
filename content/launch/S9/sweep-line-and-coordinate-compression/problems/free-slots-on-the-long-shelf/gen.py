import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, C, kind, q = A[1], A[2], A[3], A[4]
iv = []
if kind == "same":
    a = rng.randint(0, C - 1)
    iv = [(a, rng.randint(a + 1, C))] * n
elif kind == "nest":
    iv = [(i, C - i) for i in range(n)]
elif kind == "chain":
    p = sorted(rng.sample(range(C + 1), n + 1))
    iv = [(p[i], p[i + 1]) for i in range(n)]
elif kind == "apart":
    p = sorted(rng.sample(range(C + 1), 2 * n))
    iv = [(p[2 * i], p[2 * i + 1]) for i in range(n)]
elif kind == "few":
    v = rng.sample(range(C + 1), min(4, C + 1))
    iv = [tuple(sorted(rng.sample(v, 2))) for _ in range(n)]
elif kind == "long":
    iv = [(rng.randint(0, C // 10), rng.randint(C - C // 10, C)) for _ in range(n)]
elif kind == "short":
    for _ in range(n):
        a = rng.randint(0, C - 5)
        iv.append((a, a + rng.randint(1, 5)))
else:
    iv = [tuple(sorted(rng.sample(range(C + 1), 2))) for _ in range(n)]
rng.shuffle(iv)
print(n, q)
for l, r in iv:
    print(max(1, l), max(1, r))
for i in range(q):
    if n > 1 and rng.random() < 0.3:
        a, b = sorted([max(1, rng.choice(iv)[rng.randint(0, 1)]), max(1, rng.choice(iv)[rng.randint(0, 1)])])
    elif i % 2:
        a, b = rng.randint(1, max(1, C // 100)), rng.randint(C - C // 100, C)
    else:
        a, b = sorted([rng.randint(1, C), rng.randint(1, C)])
    print(a, b)
