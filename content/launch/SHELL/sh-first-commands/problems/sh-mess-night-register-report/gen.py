import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

f, q, size, kind = A[1], A[2], A[3], A[4]
words = ["Asha", "Ravi", "block", "Ganga", "Kaveri", "floor 2", "Imran", "A.", "wing"]


def text():
    parts = [rng.choice(words) for _ in range(rng.randint(1, 3))]
    if kind == "stars" and rng.randint(1, 2) == 1:
        parts.insert(rng.randint(0, len(parts)), "*")
    gap = " " * (rng.randint(1, 3) if kind in ("gaps", "stars") else 1)
    return gap.join(parts)[:40]


names = []
i = 0
while len(names) < f:
    base = rng.choice(["ganga", "kaveri", "tapti", "yamuna"])
    if kind in ("spaced", "mix", "stars", "gaps"):
        base += rng.choice([" ", "  ", " block "]) if rng.randint(1, 2) == 1 else ""
    name = base + str(i) + ".txt"
    i += 1
    names.append(name)
print(f, rng.choice([1, 500, rng.randint(2, 499)]))
for name in names:
    k = rng.randint(1, size)
    if kind == "empty" and rng.randint(1, 3) > 1:
        k = 1
    if kind == "single":
        k = 2
    if kind == "full":
        k = size
    print(name)
    print(k)
    for _ in range(k):
        print(text())
print(q)
for j in range(q):
    if names and (kind == "full" or rng.randint(1, 5) > 1):
        print(rng.choice(names))
    else:
        print(rng.choice(["gone", "old block", "x  y"]) + str(rng.randint(0, 9)) + ".txt")
