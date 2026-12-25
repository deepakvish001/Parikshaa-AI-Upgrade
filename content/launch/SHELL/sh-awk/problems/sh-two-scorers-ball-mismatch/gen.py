import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def ball():
    r = rng.choice("012346W")
    if rng.random() < 0.15:
        r += " " + rng.choice(["wd", "nb", "lb"])
    return r
n = 3000 if kind == "big" else rng.randint(1, 8)
a = [ball() for _ in range(n)]
b = list(a)
for i in range(n):
    if rng.random() < (0.05 if kind == "big" else 0.3):
        b[i] = ball()
if kind == "extra":
    a = a[:rng.randint(0, n - 1)] if rng.random() < 0.5 else a
    if len(a) == n:
        b = b[:rng.randint(0, n - 1)]
if kind == "emptya":
    a = []
if kind == "emptyb":
    b = []
if kind == "tag":
    b = [x.split()[0] + (" " + rng.choice(["wd", "nb"]) if rng.random() < 0.4 else "") for x in a]
for x in a:
    print(x)
print("--")
for x in b:
    print(x)
