import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["Asha", "Ravi", "Meena", "Kabir", "D'Souza", "K.", "Zoya", "Rao"]
print(n)
for i in range(n):
    if kind == "zeros":
        marks = [rng.randint(0, 9) for _ in range(3)]
    elif kind == "lead":
        marks = [rng.randint(10, 77) for _ in range(3)]
    elif kind == "full":
        marks = [100, 100, 100]
    elif kind == "third":
        base = rng.randint(1, 99)
        marks = [base, base, base + 1 if rng.random() < 0.5 else base - 1]
    else:
        marks = [rng.randint(0, 100) for _ in range(3)]
    gap = rng.choice([" ", "  ", "   "]) if kind == "gaps" else " "
    name = gap.join(rng.choice(words) for _ in range(rng.randint(1, 3)))[:40].strip()
    print(" ".join("%03d" % m for m in marks), name)
