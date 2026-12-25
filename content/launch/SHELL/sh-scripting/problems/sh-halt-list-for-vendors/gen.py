import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
words = ["Nagar", "Road", "City", "Junction", "Cantt", "Khurd", "Kalan", "Ganj", "Pur", "Halt", "New", "Old"]
print(n, k)
for _ in range(n):
    if kind == "exact":
        h = rng.choice([max(k - 1, 0), k, min(k + 1, 60)])
    elif kind == "none":
        h = rng.randint(0, k - 1)
    elif kind == "all":
        h = rng.randint(k, 60)
    else:
        h = rng.randint(0, 60)
    w = 4 if kind == "long" else rng.randint(1, 3)
    print(h, *[rng.choice(words) for _ in range(w)])
