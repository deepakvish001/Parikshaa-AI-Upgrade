import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "open":
    s = ["."] * n
elif kind == "full":
    s = ["#"] * n
elif kind == "many":
    s = [rng.choice(".#") for _ in range(n)]
elif kind == "rare":
    s = ["#" if rng.random() < 0.08 else "." for _ in range(n)]
elif kind == "pairs":
    s = []
    while len(s) < n:
        s += ["."] * rng.randint(k, k + 4) + ["#"]
    s = s[:n]
elif kind == "twins":
    half = (n - 1) // 2
    a = ["#" if rng.random() < 0.15 else "." for _ in range(half)]
    s = a + ["#"] * (n - 2 * half) + a
else:
    s = ["#" if rng.random() < 0.25 else "." for _ in range(n)]
print(n, k)
print("".join(s))
