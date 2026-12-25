import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = ["ravi", "asha", "om", "zoya", "dev", "anu", "kiran", "bela", "a"]
print(n)
for i in range(n):
    if kind == "one":
        r = 12
    elif kind == "two":
        r = rng.choice([9, 10])
    elif kind == "up":
        r = i * 100 // max(n, 1) + 1
    else:
        r = rng.randint(1, 100)
    print(rng.choice(names), r)
