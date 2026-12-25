import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
first = ["Aman", "Bina", "Charu", "Dev", "Esha", "Farid", "Gita", "Hari"]
last = ["Rao", "Das", "Khan", "Nair", "Sen"]
n = rng.randint(1, 8) if kind in ("small", "one", "two", "spaces") else 2500
for _ in range(n):
    name = rng.choice(first)
    if kind == "spaces" or (kind != "one" and rng.random() < 0.4):
        name += " " + rng.choice(last)
    k = {"one": 1, "two": 2}.get(kind, rng.randint(1, 40 if kind == "big" else 6))
    print(name + ":" + ":".join(str(rng.randint(0, 300 if kind == "big" else 40)) for _ in range(k)))
