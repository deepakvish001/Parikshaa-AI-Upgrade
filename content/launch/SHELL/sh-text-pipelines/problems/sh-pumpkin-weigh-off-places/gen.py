import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefgABCDEFG"
names = set()
while len(names) < n:
    names.add("".join(rng.choice(letters) for _ in range(rng.randint(1, 3 if n <= 50 else 8))))
names = sorted(names)
rng.shuffle(names)
print(n, k)
for name in names:
    if kind == "same":
        w = 500
    elif kind == "few":
        w = rng.randint(1, 3)
    elif kind == "wide":
        w = rng.choice([9, 90, 100, 900, 1000, 1000000])
    elif kind == "big":
        w = rng.randint(1, 1000000)
    else:
        w = rng.randint(1, 8)
    print(name, w)
