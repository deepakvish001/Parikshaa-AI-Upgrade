import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], int(A[2])
TEXT = ["pulse ok", "bed 7 asleep", "gave water", "temp 99", "BEGIN DRAFT", "END DRAFT", "say BEGIN DRAFT later", "not END DRAFT yet", "BEGIN DRAFTS", "  "]
def plain():
    return rng.choice(TEXT[:4])
rows = []
for i in range(size):
    if kind == "plain":
        rows.append(plain())
    elif kind == "marks":
        rows.append(rng.choice(["BEGIN DRAFT", "END DRAFT", plain(), plain()]))
    else:
        rows.append(rng.choice(TEXT[:9]) if rng.random() < 0.5 else plain())
if kind == "late":
    a = rng.randint(max(1, size // 2), size)
    rows = [rng.choice(["BEGIN DRAFT", "END DRAFT", plain(), plain(), plain()]) for i in range(size)]
else:
    a = rng.randint(1, size + 1)
b = rng.randint(a, a + max(1, size // 4))
print(a, b)
print("\n".join(rows))
