import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
stops = ["depot", "market", "school", "lake", "mill", "gate", "park", "noon", "a", "ab"]
print(n)
for _ in range(n):
    k = 1 if kind == "single" else 2 if kind == "pair" else 20 if kind == "long" else rng.randint(1, 6)
    print("-".join(rng.choice(stops[:2] if kind == "few" else stops) for _ in range(k)))
