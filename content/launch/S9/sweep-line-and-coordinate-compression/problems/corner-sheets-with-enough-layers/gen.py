import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
k = rng.randint(1, max(1, n // 2))
if kind == "tiny":
    s = [(rng.randint(1, 5), rng.randint(1, 5)) for _ in range(n)]
elif kind == "same":
    v = (rng.randint(1, 9), rng.randint(1, 9))
    s = [v] * n
    k = rng.choice([1, n, n + 1])
elif kind == "samey":
    s = [(rng.randint(1, 9), 7) for _ in range(n)]
elif kind == "toomany":
    s = [(rng.randint(1, 9), rng.randint(1, 9)) for _ in range(n)]
    k = n + rng.randint(1, 3)
elif kind == "stairs":
    xs = sorted(rng.sample(range(1, 3 * n + 1), n))
    ys = sorted(rng.sample(range(1, 3 * n + 1), n), reverse=True)
    s = list(zip(xs, ys))
    rng.shuffle(s)
    k = rng.randint(1, min(3, n))
elif kind == "huge":
    s = [(rng.randint(B - 10**6, B), rng.randint(B - 10**6, B)) for _ in range(n)]
    k = rng.choice([1, n // 2 + 1, n])
elif kind == "allk":
    s = [(rng.randint(1, B), rng.randint(1, B)) for _ in range(n)]
    k = n
elif kind == "bigstairs":
    s = [(B - (n - i) * 20000, B - i * 20000) for i in range(n)]
    rng.shuffle(s)
    k = 2
else:
    s = [(rng.randint(1, B), rng.randint(1, B)) for _ in range(n)]
print(n, min(k, 40000))
for x, y in s:
    print(x, y)
