import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = {"none": 0, "one": 1, "big": 2000}.get(kind, rng.randint(2, 7))
print(rng.choice(["Mess XI vs Hostel XI", "Lane 4 final", "Sunday cup", "A vs B"]))
for _ in range(n):
    k = rng.randint(1, 12) if kind != "six" else 6
    top = 0 if kind == "dot" else 7
    print(" ".join(str(rng.randint(0, top)) for _ in range(k)))
