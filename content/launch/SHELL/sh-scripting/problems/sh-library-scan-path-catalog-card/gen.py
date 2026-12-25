import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = "abcdefgh"
def word(k):
    return "".join(rng.choice(L) for _ in range(rng.randint(1, k)))
def part(first):
    s = rng.choice(L)
    for _ in range(rng.randint(0, 2 if kind != "long" else 4)):
        sep = rng.choice("_.-" if kind != "under" else "___")
        s += sep + word(3) if rng.randint(0, 3) else sep + str(rng.randint(0, 9))
    if not first and rng.randint(0, 1):
        s = rng.choice(["", "_"]) + s
    return s
print(n)
for _ in range(n):
    depth = {"flat": 0, "deep": 3}.get(kind, rng.randint(0, 3))
    dirs = [part(False) for _ in range(depth)]
    name = part(True)
    if kind == "noext":
        name = name.replace(".", "-")
        dirs = [d + ".x" if rng.randint(0, 1) else d for d in dirs]
    elif kind == "dots":
        name += "." + word(2) + "." + word(3)
    elif rng.randint(0, 2):
        name += "." + rng.choice(["pdf", "txt", "epub", "v2", "PDF"])
    if kind == "under":
        name = rng.choice(L) + "__" + name + rng.choice(["", "_"])
    p = "/".join(dirs + [name])[:80].rstrip("./")
    a = "" if kind == "anon" or rng.randint(0, 2) == 0 else " ".join(word(6) for _ in range(rng.randint(1, 3)))
    print(p + ";" + a)
