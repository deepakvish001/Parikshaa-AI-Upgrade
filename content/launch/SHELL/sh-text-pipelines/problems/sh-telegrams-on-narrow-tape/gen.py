import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if kind == "one":
    w = 1
elif kind == "wide":
    w = 80
else:
    w = rng.randint(2, 8)
def word(k):
    return "".join(rng.choice("abcdefgh0123-") for _ in range(k))
a = []
for i in range(n):
    if kind == "exact":
        k = w * rng.randint(1, 3)
    elif kind == "long":
        k, w = 100, 7
    elif kind == "one":
        k = rng.randint(0, 4 if n > 100 else 9)
    elif kind == "blanks":
        k = 0 if rng.random() < 0.6 else rng.randint(1, 12)
    elif kind == "wide":
        k = rng.randint(1, 100)
    else:
        k = 0 if rng.random() < 0.15 else rng.randint(1, 20)
    a.append(word(k))
if n and a[-1] == "":
    a[-1] = word(3)
print(n, w)
for x in a:
    print(x)
