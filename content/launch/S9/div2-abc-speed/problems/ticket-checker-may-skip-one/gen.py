import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind, top = A[1], A[2], A[3]
s = rng.randint(1, top)
coach = [rng.randint(1, top) for _ in range(m)]
if kind == "dup":
    values = [rng.randint(1, top) for _ in range(3)]
    coach = [rng.choice(values) for _ in range(m)]
elif kind == "same":
    coach = [rng.randint(1, top)] * m
elif kind == "right":
    s = 1
elif kind == "left":
    s = top
elif kind == "ends":
    s = rng.randint(top // 3 + 1, 2 * top // 3 + 1)
    coach = [rng.choice([1, 2, top - 1, top]) for _ in range(m)]
elif kind == "outlier":
    coach = [rng.randint(1, max(1, top // 10)) for _ in range(m)]
    coach[rng.randrange(m)] = top
elif kind == "bigfar":
    s = top
    coach = [rng.randint(1, 10) for _ in range(m - 2)] + [top - 1, top - 2]
    rng.shuffle(coach)
elif kind == "extreme":
    s = 1
    coach = [rng.randint(top - 100, top) for _ in range(m)]
    coach[rng.randrange(m)] = 1
    coach[rng.randrange(m)] = 1
elif kind == "sorted":
    coach.sort()
print(m, s)
print(*coach)
