import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def folder():
    d = ["rack%d" % rng.randint(1, 3 if kind != "wide" else 9)]
    if rng.randint(0, 2) == 0 or kind == "deep":
        d.append("rack%d" % rng.randint(1, 3))
    if kind == "one":
        d = ["rack1"]
    return "/".join(d)
stems = ["a", "A", "a b", "a_b", "A B", "A_b", "a 2", "a_2", "b", "B"]
exts = ["", ".txt", ".TXT", ".tmp", ".TMP", ".Tmp", ".v1.txt", ".pdf"]
if kind == "clash":
    stems = ["n x", "n_x", "N X", "N_x", "n X", "n x 2", "n_x_2", "n_x_3", "N x"]
    exts = [".txt", ".Txt", ""]
if kind == "plain":
    stems = ["a", "b", "c", "d", "e", "f", "g1", "h2", "k9"]
def name():
    if kind == "wide" or (kind == "mix" and rng.randint(0, 3) == 0):
        s = "".join(rng.choice("abXY 1_.") for _ in range(rng.randint(0, 10)))
        return rng.choice("abXY1") + s + rng.choice("abXY1")
    return rng.choice(stems) + rng.choice(exts)
seen = []
have = set()
tries = 0
while len(seen) < n and tries < 40 * n:
    tries += 1
    p = folder() + "/" + " ".join(name().split())
    if p not in have:
        have.add(p)
        seen.append(p)
print(len(seen))
for p in seen:
    empty = kind == "gone" or rng.randint(0, 9) == 0
    t = "" if empty else " ".join("".join(rng.choice("abcde") for _ in range(rng.randint(1, 4))) for _ in range(rng.randint(1, 3)))
    print(p + "|" + t)
