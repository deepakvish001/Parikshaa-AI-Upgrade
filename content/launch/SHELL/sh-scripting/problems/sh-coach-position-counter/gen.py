import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
good = ["A1", "B1", "B2", "B10", "H1", "A10", "S1", "S2", "S12", "GEN", "UR"]
bad = ["SLR", "PC", "B", "S", "A", "S1X", "B1X", "H100", "S100", "GENX", "URS", "C1", "EOG", "A1B", "1A", "XS1", "GE", "U"]
print(t)
for _ in range(t):
    n = 24 if kind == "full" else rng.randint(1, 8)
    if kind == "good":
        pool = good
    elif kind == "bad":
        pool = bad
    else:
        pool = good + bad
    print(*[rng.choice(pool) for _ in range(n)])
