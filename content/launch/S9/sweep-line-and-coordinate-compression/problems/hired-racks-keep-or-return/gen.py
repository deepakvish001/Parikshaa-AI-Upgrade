import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
R = rng.randint(1, 5)
F = rng.randint(0, 20)
def stay(top):
    a, b = sorted(rng.sample(range(0, top + 1), 2))
    return (a, b)
if kind == "mix":
    s = [stay(14) for _ in range(n)]
elif kind == "short":
    s = []
    for _ in range(n):
        a = rng.randrange(0, 18)
        s.append((a, a + rng.randint(1, 2)))
elif kind == "free":
    s = [stay(14) for _ in range(n)]
    F = 0
elif kind == "dear":
    s = [stay(14) for _ in range(n)]
    F = 1000
elif kind == "touch":
    s = [(2 * (i // 2), 2 * (i // 2) + 2) for i in range(n)]
    rng.shuffle(s)
elif kind == "same":
    v = stay(12)
    s = [v] * n
elif kind == "stairs":
    h = n // 2
    s = [(i, 2 * h + 1 - i) for i in range(h)] + [(2 * h + 3 + i, 2 * h + 6 + i) for i in range(n - h)]
    R, F = 2, rng.randint(3, 15)
elif kind == "nestbig":
    h = n // 2
    s = [(i, 2 * h - i) for i in range(h)] + [(B - h + i, B) for i in range(n - h)]
    R, F = 10**4, B
elif kind == "comb":
    s = []
    for i in range(n):
        a = i * 20000
        s.append((a, a + rng.randint(1, 100)))
    R, F = 10**4, B
elif kind == "waves":
    s = []
    for i in range(n):
        a = rng.randrange(0, 200) * 1000
        s.append((a, a + rng.randint(1, 999)))
    R, F = rng.randint(1, 100), rng.randint(1000, 100000)
elif kind == "huge":
    s = [(0, B)] * n
    R, F = 10**4, B
elif kind == "tower":
    h = n // 2
    s = [(i, h + i + 1) for i in range(h)] + [(3 * h + i, 4 * h + i + 1) for i in range(n - h)]
    R, F = 3, 10**5
else:
    s = [stay(B) for _ in range(n)]
    R, F = rng.randint(1, 10**4), rng.randint(0, B)
print(n, R, F)
for p in s:
    print(*p)
