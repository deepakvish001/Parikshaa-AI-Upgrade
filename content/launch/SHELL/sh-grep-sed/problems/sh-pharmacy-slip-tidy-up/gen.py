import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], int(A[2])
WORDS = ["OD", "BD", "tab", "Dolo", "after", "food", "CODE", "BODY", "OD,", "(BD)", "BD.", "OD_1", "2BD", "od", "#3", "x-OD"]
def row():
    pick = rng.random()
    if kind == "blank" and pick < 0.5:
        return " " * rng.randint(0, 5)
    if kind == "comment" and pick < 0.5:
        return " " * rng.randint(0, 3) + "#" + rng.choice(["", " OD", "call BD"])
    out = " " * rng.choice([0, 0, 1, 3])
    for i in range(rng.randint(1, 6)):
        out += ("" if i == 0 else " " * rng.choice([1, 1, 1, 2, 4])) + rng.choice(WORDS)
    out += " " * rng.choice([0, 0, 2])
    return out[:80]
rows = [row() for i in range(size)]
if rows[-1] == "":
    rows[-1] = "tab"
print("\n".join(rows))
