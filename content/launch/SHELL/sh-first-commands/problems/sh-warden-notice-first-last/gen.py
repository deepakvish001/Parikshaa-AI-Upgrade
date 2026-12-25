import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["Mess", "closed", "Sunday", "Hostel", "Warden", "note", "8", "PM", "Block-B", "please!"]


def row():
    parts = [rng.choice(words) for _ in range(rng.randint(1, 5))]
    if kind == "stars":
        parts.insert(rng.randint(0, len(parts)), "*" * rng.randint(1, 3))
    if kind == "gaps":
        out = ""
        for p in parts:
            out += p + " " * rng.randint(1, 4)
        return (" " * rng.randint(0, 3) + out)[:70]
    if kind == "odd":
        parts.insert(0, rng.choice(["*", "-n", "-e", "[a]", "?"]))
    return " ".join(parts)[:70]


rows = [row() for _ in range(n)]
for i in range(1, n - 1):
    if rng.randint(1, 7) == 1:
        rows[i] = ""
for r in rows:
    print(r)
